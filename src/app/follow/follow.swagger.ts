/**
 * @swagger
 * tags:
 *   name: Follow
 *   description: Follow relationships and follow request management
 *
 * components:
 *   schemas:
 *     FollowResponse:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: "675abc123456789012345678"
 *         follower:
 *           type: string
 *           example: "675abc123456789012345679"
 *         following:
 *           type: string
 *           example: "675abc123456789012345680"
 *
 *     FollowRequestResponse:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *         requester:
 *           type: string
 *         recipient:
 *           type: string
 *         status:
 *           type: string
 *           enum: [pending, accepted, rejected]
 *
 *     FollowActionResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         message:
 *           type: string
 *
 *     FollowErrorResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: false
 *         message:
 *           type: string
 *
 *   parameters:
 *     UserId:
 *       name: userId
 *       in: path
 *       required: true
 *       schema:
 *         type: string
 *       description: Target user's MongoDB ObjectId
 *
 *     RequestId:
 *       name: requestId
 *       in: path
 *       required: true
 *       schema:
 *         type: string
 *       description: Follow request MongoDB ObjectId
 *
 *     Page:
 *       name: page
 *       in: query
 *       required: false
 *       schema:
 *         type: integer
 *         default: 1
 *         minimum: 1
 *
 *     Limit:
 *       name: limit
 *       in: query
 *       required: false
 *       schema:
 *         type: integer
 *         default: 20
 *         minimum: 1
 *
 * paths:
 *   /follow/{userId}:
 *     post:
 *       summary: Follow a user or send a follow request
 *       tags: [Follow]
 *       security:
 *         - accessCookie: []
 *       parameters:
 *         - $ref: '#/components/parameters/UserId'
 *       responses:
 *         '201':
 *           description: Follow created or follow request sent
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   success:
 *                     type: boolean
 *                   message:
 *                     type: string
 *                   data:
 *                     oneOf:
 *                       - $ref: '#/components/schemas/FollowResponse'
 *                       - $ref: '#/components/schemas/FollowRequestResponse'
 *         '400':
 *           description: Invalid user ID or attempting to follow yourself
 *         '401':
 *           description: Unauthorized
 *         '404':
 *           description: User not found
 *         '409':
 *           description: Already following or follow request already sent
 *
 *     delete:
 *       summary: Unfollow a user
 *       tags: [Follow]
 *       security:
 *         - accessCookie: []
 *       parameters:
 *         - $ref: '#/components/parameters/UserId'
 *       responses:
 *         '200':
 *           description: User unfollowed successfully
 *           content:
 *             application/json:
 *               schema:
 *                 $ref: '#/components/schemas/FollowActionResponse'
 *         '401':
 *           description: Unauthorized
 *         '400':
 *           description: Invalid user ID
 *         '404':
 *           description: User is not being followed
 *
 *   /follow/{userId}/followers:
 *     get:
 *       summary: Get a user's followers
 *       tags: [Follow]
 *       security:
 *         - accessCookie: []
 *       parameters:
 *         - $ref: '#/components/parameters/UserId'
 *         - $ref: '#/components/parameters/Page'
 *         - $ref: '#/components/parameters/Limit'
 *       responses:
 *         '200':
 *           description: Followers retrieved successfully
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   success:
 *                     type: boolean
 *                   message:
 *                     type: string
 *                   data:
 *                     type: array
 *                     items:
 *                       type: object
 *                       properties:
 *                         follower:
 *                           type: object
 *                           properties:
 *                             _id:
 *                               type: string
 *                             userName:
 *                               type: string
 *         '401':
 *           description: Unauthorized
 *         '404':
 *           description: User not found
 *
 *   /follow/{userId}/following:
 *     get:
 *       summary: Get users followed by a user
 *       tags: [Follow]
 *       security:
 *         - accessCookie: []
 *       parameters:
 *         - $ref: '#/components/parameters/UserId'
 *         - $ref: '#/components/parameters/Page'
 *         - $ref: '#/components/parameters/Limit'
 *       responses:
 *         '200':
 *           description: Following list retrieved successfully
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   success:
 *                     type: boolean
 *                   message:
 *                     type: string
 *                   data:
 *                     type: array
 *                     items:
 *                       type: object
 *                       properties:
 *                         following:
 *                           type: object
 *                           properties:
 *                             _id:
 *                               type: string
 *                             userName:
 *                               type: string
 *         '401':
 *           description: Unauthorized
 *         '404':
 *           description: User not found
 *
 *   /follow/requests:
 *     get:
 *       summary: Get pending incoming follow requests
 *       tags: [Follow]
 *       security:
 *         - accessCookie: []
 *       parameters:
 *         - $ref: '#/components/parameters/Page'
 *         - $ref: '#/components/parameters/Limit'
 *       responses:
 *         '200':
 *           description: Follow requests retrieved successfully
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   success:
 *                     type: boolean
 *                   message:
 *                     type: string
 *                   data:
 *                     type: array
 *                     items:
 *                       type: object
 *                       properties:
 *                         _id:
 *                           type: string
 *                         requester:
 *                           type: object
 *                           properties:
 *                             _id:
 *                               type: string
 *                             userName:
 *                               type: string
 *                         recipient:
 *                           type: string
 *                         status:
 *                           type: string
 *                           example: pending
 *         '401':
 *           description: Unauthorized
 *
 *   /follow/requests/{requestId}/accept:
 *     patch:
 *       summary: Accept a follow request
 *       tags: [Follow]
 *       security:
 *         - accessCookie: []
 *       parameters:
 *         - $ref: '#/components/parameters/RequestId'
 *       responses:
 *         '200':
 *           description: Follow request accepted successfully
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   success:
 *                     type: boolean
 *                   message:
 *                     type: string
 *                   data:
 *                     $ref: '#/components/schemas/FollowRequestResponse'
 *         '400':
 *           description: Invalid request ID
 *         '401':
 *           description: Unauthorized
 *         '404':
 *           description: Pending follow request not found
 *         '409':
 *           description: Follow request is no longer pending
 *
 *   /follow/requests/{requestId}/reject:
 *     patch:
 *       summary: Reject a follow request
 *       tags: [Follow]
 *       security:
 *         - accessCookie: []
 *       parameters:
 *         - $ref: '#/components/parameters/RequestId'
 *       responses:
 *         '200':
 *           description: Follow request rejected successfully
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   success:
 *                     type: boolean
 *                   message:
 *                     type: string
 *                   data:
 *                     $ref: '#/components/schemas/FollowRequestResponse'
 *         '400':
 *           description: Invalid request ID
 *         '401':
 *           description: Unauthorized
 *         '404':
 *           description: Pending follow request not found
 */
