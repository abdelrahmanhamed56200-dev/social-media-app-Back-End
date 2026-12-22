/**
 * @swagger
 * tags:
 *   name: Comment
 *   description: Comment management endpoints
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     CreateCommentRequest:
 *       type: object
 *       required:
 *         - content
 *       properties:
 *         content:
 *           type: string
 *           minLength: 1
 *           example: Great post!
 *
 *     UpdateCommentRequest:
 *       type: object
 *       required:
 *         - content
 *       properties:
 *         content:
 *           type: string
 *           minLength: 1
 *           example: Updated comment content
 *
 *     Comment:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: 674a12345678901234567890
 *         content:
 *           type: string
 *           example: Great post!
 *         userId:
 *           type: string
 *           example: 674a12345678901234567891
 *         postId:
 *           type: string
 *           example: 674a12345678901234567892
 *
 *     CommentSuccessResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         message:
 *           type: string
 *           example: Comment retrieved successfully
 *         data:
 *           $ref: '#/components/schemas/Comment'
 *
 *     CommentsListResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         message:
 *           type: string
 *           example: Comments retrieved successfully
 *         results:
 *           type: integer
 *           example: 2
 *         data:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Comment'
 *
 *     CommentDeleteResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         message:
 *           type: string
 *           example: Comment deleted successfully
 *
 *     CommentErrorResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: false
 *         message:
 *           type: string
 *           example: Comment not found
 *
 *   parameters:
 *     PostId:
 *       name: postId
 *       in: path
 *       required: true
 *       description: MongoDB Post ID
 *       schema:
 *         type: string
 *         example: 674a12345678901234567892
 *
 *     CommentId:
 *       name: id
 *       in: path
 *       required: true
 *       description: MongoDB Comment ID
 *       schema:
 *         type: string
 *         example: 674a12345678901234567890
 */

/**
 * @swagger
 * /comment/post/{postId}:
 *   post:
 *     summary: Create a comment on a post
 *     description: Creates a comment for the specified post. Comments must be enabled on the post.
 *     tags: [Comment]
 *     security:
 *       - accessCookie: []
 *     parameters:
 *       - $ref: '#/components/parameters/PostId'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateCommentRequest'
 *     responses:
 *       201:
 *         description: Comment created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CommentSuccessResponse'
 *       400:
 *         description: Invalid post ID, invalid user ID, or empty comment content
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CommentErrorResponse'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Comments are disabled for this post
 *       404:
 *         description: Post not found
 *
 *   get:
 *     summary: Get all comments for a post
 *     description: Retrieves all comments associated with the specified post.
 *     tags: [Comment]
 *     security:
 *       - accessCookie: []
 *     parameters:
 *       - $ref: '#/components/parameters/PostId'
 *     responses:
 *       200:
 *         description: Comments retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CommentsListResponse'
 *       400:
 *         description: Invalid post ID
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Post not found
 */

/**
 * @swagger
 * /comment/{id}:
 *   get:
 *     summary: Get a comment by ID
 *     tags: [Comment]
 *     security:
 *       - accessCookie: []
 *     parameters:
 *       - $ref: '#/components/parameters/CommentId'
 *     responses:
 *       200:
 *         description: Comment retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CommentSuccessResponse'
 *       400:
 *         description: Invalid comment ID
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Comment not found
 *
 *   patch:
 *     summary: Update a comment
 *     description: Only the comment owner can update the comment.
 *     tags: [Comment]
 *     security:
 *       - accessCookie: []
 *     parameters:
 *       - $ref: '#/components/parameters/CommentId'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateCommentRequest'
 *     responses:
 *       200:
 *         description: Comment updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CommentSuccessResponse'
 *       400:
 *         description: Invalid comment ID, invalid user ID, or empty content
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: User is not the comment owner
 *       404:
 *         description: Comment not found
 *
 *   delete:
 *     summary: Delete a comment
 *     description: The comment owner or the owner of the associated post can delete the comment.
 *     tags: [Comment]
 *     security:
 *       - accessCookie: []
 *     parameters:
 *       - $ref: '#/components/parameters/CommentId'
 *     responses:
 *       200:
 *         description: Comment deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CommentDeleteResponse'
 *       400:
 *         description: Invalid comment ID or invalid user ID
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: User is not authorized to delete this comment
 *       404:
 *         description: Comment not found
 */
