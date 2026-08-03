import express from 'express'
import { StatusCodes } from 'http-status-codes'
import { boardRoute } from './boardRoutes'
import { columnRoute } from '~/routes/v1/columnRoutes'
import { cardRoute } from '~/routes/v1/cardRoutes'
import { userRoute } from '~/routes/v1/userRouters'
import { invitationRoute } from '~/routes/v1/invitationRoute'

const Router = express.Router()

Router.get('/status', (req, res) => {
  res.status(StatusCodes.OK).json({ message: 'API v1 ready to use' })
})
// Board API
Router.use('/boards', boardRoute)

// Column API
Router.use('/columns', columnRoute)

// Card API
Router.use('/cards', cardRoute)

// User API
Router.use('/users', userRoute)

// Invitation API
Router.use('/invitations', invitationRoute)

export const APIs_V1 = Router
