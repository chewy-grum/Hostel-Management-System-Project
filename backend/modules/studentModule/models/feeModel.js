const db = require("../../../config/db");

const Fee = {
  createFee: (
    userId,
    studentId,
    roomType,
    paymentMethod,
    feeAmount,
    callback
  ) => {

    // Find student
    const getStudentSql = `
      SELECT id, feesPaid, room
      FROM students
      WHERE studentId = ?
    `;

    db.query(
      getStudentSql,
      [studentId],
      (err, students) => {

        if (err) {
          return callback(err);
        }

        if (students.length === 0) {
          return callback({
            message: "Student not found"
          });
        }

        const student = students[0];
        const actualStudentId = student.id;

        // Prevent duplicate payments
        if (student.feesPaid === 1) {
          return callback({
            message: `Student has already been allocated room ${student.room}`
          });
        }


        // Insert fee
        const feeSql = `
          INSERT INTO fees
          (student_id, room_type, payment_method, amount, status)
          VALUES (?, ?, ?, ?, ?)
        `;

        db.query(
          feeSql,
          [
            actualStudentId,
            roomType,
            paymentMethod,
            feeAmount,
            "Paid",
          ],
          (err, feeResult) => {

            if (err) {
              return callback(err);
            }

            // Find available room
            const roomSql = `
              SELECT *
              FROM hostel_rooms
              WHERE title = ?
              AND occupied < capacity
              LIMIT 1
            `;

            db.query(
              roomSql,
              [roomType],
              (err, rooms) => {

                if (err) {
                  return callback(err);
                }

                if (rooms.length === 0) {
                  return callback({
                    message: "No rooms available for this room type"
                  });
                }

                const room = rooms[0];

                // Increase occupied count
                const updateRoomSql = `
                  UPDATE hostel_rooms
                  SET occupied = occupied + 1
                  WHERE id = ?
                `;

                db.query(
                  updateRoomSql,
                  [room.id],
                  (err) => {

                    if (err) {
                      return callback(err);
                    }

                    // Update student
                    const updateStudentSql = `
                      UPDATE students
                      SET
                        feesPaid = 1,
                        roomType = ?,
                        room = ?
                      WHERE studentId = ?
                    `;

                    db.query(
                      updateStudentSql,
                      [
                        roomType,
                        room.room_no,
                        studentId
                      ],
                      (err, updateResult) => {

                        if (err) {
                          return callback(err);
                        }

                        const updateAttendanceSql = `
      UPDATE attendance
      SET room = ?
      WHERE student_id = ?
    `;

                        db.query(
                          updateAttendanceSql,
                          [room.room_no, actualStudentId],
                          (err) => {

                            if (err) {
                              return callback(err);
                            }

                            callback(null, {
                              roomAllocated: room.room_no
                            });
                          }
                        );
                      }
                    );
                  }
                );
              }
            );
          }
        );
      }
    );
  },
};

module.exports = Fee;