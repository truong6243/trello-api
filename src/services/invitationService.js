import { invitationModel } from '~/models/invitationModel'
import { userModel } from '~/models/userModel'
import { boardModel } from '~/models/boardModel'
import ApiError from '~/utils/ApiError'
import { StatusCodes } from 'http-status-codes'
import { pickUser } from '~/utils/formatters'
import { BOARD_INVITATION_STATUS, INVITATION_TYPES } from '~/utils/constants'

const createNewBoardInvitation = async (inviterId, reqBody) => {
  try {
    // người đi mời inviter
    const inviter = await userModel.findOnebyId(inviterId)
    // người được mời invitee
    const invitee = await userModel.findOnebyEmail(reqBody.inviteeEmail)
    // lấy board ra đẻ xử lý data
    const board = await boardModel.findOnebyId(reqBody.boardId)
    if (!inviter || !invitee || !board) {
      throw new ApiError(
        StatusCodes.NOT_FOUND,
        'inviter, invitee or board not found!'
      )
    }
    // tạo data cần thiết để db
    const newInvitationData = {
      inviterId,
      inviteeId: invitee._id.toString(), // chuyển từ ObJd về string vì bên modal cần check lại
      type: INVITATION_TYPES.BOARD_INVITATION,
      boardInvitation: {
        boardId: board._id.toString(),
        status: BOARD_INVITATION_STATUS.PENDING
      }
    }
    // gọi sang modal để lưu vào db
    const createdInvitation =
      await invitationModel.createNewBoardInvitation(newInvitationData)
    const getInvitation = await invitationModel.findOnebyId(
      createdInvitation.insertedId
    )
    // ngoài thông tin của board invitation mới tạo thì trả về cả board, inviter, invitee cho FE dễ xử lý
    const resInvitation = {
      ...getInvitation,
      board,
      inviter: pickUser(inviter),
      invitee: pickUser(invitee)
    }
    return resInvitation
  } catch (error) {
    throw error
  }
}
// lấy ra toàn bộ thông báo của user
const getInvitations = async (userId) => {
  try {
    const getInvitations = await invitationModel.findByUser(userId)
    // vì inviter, invitee đang là giá trị mảng 1 phần tử lên ta biến đổi thành object để trả về cho FE
    const resInvitation = getInvitations.map((item) => ({
      ...item,
      inviter: item.inviter[0] || {},
      invitee: item.invitee[0] || {},
      board: item.board[0] || {}
    }))
    return resInvitation
  } catch (error) {
    throw error
  }
}

export const invitationService = { createNewBoardInvitation, getInvitations }
