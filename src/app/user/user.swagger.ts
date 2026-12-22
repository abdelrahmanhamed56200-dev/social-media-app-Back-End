/**
 * @swagger
 * tags:
 *   - name: User
 *     description: User profiles, privacy, friends, groups and messages
 *
 * components:
 *   schemas:
 *     UserProfileUpdateRequest:
 *       type: object
 *       minProperties: 1
 *       additionalProperties: false
 *       properties:
 *         userName:
 *           type: string
 *           minLength: 2
 *           maxLength: 20
 *           example: john_doe
 *         phoneNumber:
 *           type: string
 *           example: "+201012345678"
 *         gender:
 *           type: string
 *           enum: [male, female]
 *
 *     UserPrivacyRequest:
 *       type: object
 *       required: [isPrivate]
 *       additionalProperties: false
 *       properties:
 *         isPrivate:
 *           type: boolean
 *           example: true
 *
 *     FriendRequestBody:
 *       type: object
 *       required: [receiverId]
 *       properties:
 *         receiverId:
 *           type: string
 *           example: "65f123456789abcdef123456"
 *
 *     BlockUserRequest:
 *       type: object
 *       required: [blockedUserId]
 *       properties:
 *         blockedUserId:
 *           type: string
 *           example: "65f123456789abcdef123456"
 *
 *     CreateGroupRequest:
 *       type: object
 *       required: [name]
 *       properties:
 *         name:
 *           type: string
 *           example: Friends Group
 *         users:
 *           type: array
 *           items:
 *             type: string
 *           example: ["65f123456789abcdef123456"]
 *
 *     PresignedUrlRequest:
 *       type: object
 *       required: [fileName, contentType]
 *       properties:
 *         fileName:
 *           type: string
 *           example: profile.png
 *         contentType:
 *           type: string
 *           example: image/png
 *
 *     UserApiResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         message:
 *           type: string
 *           example: Operation completed successfully
 *         data:
 *           type: object
 *           nullable: true
 *
 *     UserErrorResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: false
 *         message:
 *           type: string
 *           example: User Not Exists.
 *
 * /user/profile:
 *   get:
 *     summary: Get the authenticated user's profile
 *     tags: [User]
 *     security:
 *       - accessCookie: []
 *     responses:
 *       200:
 *         description: Profile retrieved successfully
 *       401:
 *         description: Authentication required
 *       404:
 *         description: User not found
 *
 *   patch:
 *     summary: Update the authenticated user's profile
 *     tags: [User]
 *     security:
 *       - accessCookie: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserProfileUpdateRequest'
 *     responses:
 *       200:
 *         description: Profile updated successfully
 *       400:
 *         description: Invalid request body
 *       401:
 *         description: Authentication required
 *       404:
 *         description: User not found
 *
 * /user/privacy:
 *   patch:
 *     summary: Update account privacy settings
 *     tags: [User]
 *     security:
 *       - accessCookie: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserPrivacyRequest'
 *     responses:
 *       200:
 *         description: Privacy settings updated successfully
 *       400:
 *         description: Invalid request body
 *       401:
 *         description: Authentication required
 *       404:
 *         description: User not found
 *
 * /user/search:
 *   get:
 *     summary: Search for users by username
 *     tags: [User]
 *     security:
 *       - accessCookie: []
 *     parameters:
 *       - in: query
 *         name: search
 *         required: true
 *         schema:
 *           type: string
 *           minLength: 2
 *         description: Username search term (at least 2 characters)
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 50
 *           default: 20
 *     responses:
 *       200:
 *         description: Users retrieved successfully
 *       400:
 *         description: Search query must be at least 2 characters
 *       401:
 *         description: Authentication required
 *
 * /user/suggestions:
 *   get:
 *     summary: Get suggested users
 *     tags: [User]
 *     security:
 *       - accessCookie: []
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 50
 *           default: 10
 *     responses:
 *       200:
 *         description: User suggestions retrieved successfully
 *       401:
 *         description: Authentication required
 *
 * /user/upload-profile-pic:
 *   post:
 *     summary: Upload a profile picture
 *     description: Uploads a single image using the multipart form field named pp. The current route does not include authGuard; fix that before using this endpoint.
 *     tags: [User]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [pp]
 *             properties:
 *               pp:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Profile picture uploaded successfully
 *       400:
 *         description: Invalid file format
 *
 * /user/get-presigned-url:
 *   post:
 *     summary: Generate a presigned upload URL
 *     description: The current route does not include authGuard; fix that before using this endpoint.
 *     tags: [User]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PresignedUrlRequest'
 *     responses:
 *       200:
 *         description: Presigned URL generated successfully
 *       400:
 *         description: Invalid request
 *
 * /user/delete-profile-pic:
 *   delete:
 *     summary: Delete the profile picture
 *     description: The current route does not include authGuard; fix that before using this endpoint.
 *     tags: [User]
 *     responses:
 *       200:
 *         description: Profile picture deleted successfully
 *       404:
 *         description: User does not have a profile picture
 *
 * /user/create-friend-request:
 *   post:
 *     summary: Send a friend request
 *     tags: [User]
 *     security:
 *       - accessCookie: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/FriendRequestBody'
 *     responses:
 *       200:
 *         description: Friend request sent successfully
 *       400:
 *         description: Invalid request or users are already friends
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Friend request is blocked
 *
 * /user/accept-friend-request/{requestId}:
 *   post:
 *     summary: Accept a friend request
 *     tags: [User]
 *     security:
 *       - accessCookie: []
 *     parameters:
 *       - in: path
 *         name: requestId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Friend request accepted
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Not authorized to accept this request
 *       404:
 *         description: Friend request not found
 *
 * /user/reject-friend-request/{requestId}:
 *   post:
 *     summary: Reject a friend request
 *     tags: [User]
 *     security:
 *       - accessCookie: []
 *     parameters:
 *       - in: path
 *         name: requestId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Friend request rejected
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Not authorized to reject this request
 *       404:
 *         description: Friend request not found
 *
 * /user/block-user:
 *   post:
 *     summary: Block a user
 *     tags: [User]
 *     security:
 *       - accessCookie: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/BlockUserRequest'
 *     responses:
 *       200:
 *         description: Friend blocked
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Cannot block yourself
 *
 * /user/group:
 *   post:
 *     summary: Create a group
 *     tags: [User]
 *     security:
 *       - accessCookie: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateGroupRequest'
 *     responses:
 *       200:
 *         description: Group created successfully
 *       401:
 *         description: Authentication required
 *
 * /user/groups:
 *   get:
 *     summary: Get the authenticated user's groups
 *     tags: [User]
 *     security:
 *       - accessCookie: []
 *     responses:
 *       200:
 *         description: Groups fetched successfully
 *       401:
 *         description: Authentication required
 *
 * /user/friends:
 *   get:
 *     summary: Get the authenticated user's friends
 *     tags: [User]
 *     security:
 *       - accessCookie: []
 *     responses:
 *       200:
 *         description: Friends retrieved successfully
 *       401:
 *         description: Authentication required
 *
 * /user/messages/private/{friendId}:
 *   get:
 *     summary: Get private messages with a friend
 *     tags: [User]
 *     security:
 *       - accessCookie: []
 *     parameters:
 *       - in: path
 *         name: friendId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Private messages fetched successfully
 *       401:
 *         description: Authentication required
 *
 * /user/messages/group/{groupId}:
 *   get:
 *     summary: Get messages in a group
 *     tags: [User]
 *     security:
 *       - accessCookie: []
 *     parameters:
 *       - in: path
 *         name: groupId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Group messages fetched successfully
 *       401:
 *         description: Authentication required
 */
