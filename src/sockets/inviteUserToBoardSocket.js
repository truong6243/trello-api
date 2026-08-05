export const inviteUserToBoardSocket = (socket) => {
  socket.on('FE_USER_INVITED_TO_BOARD', (invitation) => {
    // cách làm nhanh & dơn giản emit ngược lại một sự kiện vê cho mọi client khác (ngoại trừ chính user gửi request)
    socket.broadcast.emit('BE_USER_INVITED_TO_BOARD', invitation)
  })
}
