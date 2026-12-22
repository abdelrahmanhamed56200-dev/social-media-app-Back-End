/**
 * @swagger
 * tags:
 *   name: Post
 *   description: Post creation, retrieval, updating and deletion
 *
 * components:
 *   schemas:
 *     CreatePostRequest:
 *       type: object
 *       required:
 *         - content
 *       properties:
 *         content:
 *           type: string
 *           minLength: 1
 *           maxLength: 200
 *           example: "My first post!"
 *         allowsComments:
 *           type: boolean
 *           default: true
 *           example: true
 *
 *     UpdatePostRequest:
 *       type: object
 *       required:
 *         - content
 *       properties:
 *         content:
 *           type: string
 *           minLength: 1
 *           maxLength: 200
 *           example: "Updated post content"
 *
 *     Post:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: "675abc123456789012345678"
 *         content:
 *           type: string
 *           example: "My first post!"
 *         userId:
 *           type: string
 *           example: "675abc123456789012345679"
 *         commentsCount:
 *           type: integer
 *           example: 0
 *         reactionsCount:
 *           type: integer
 *           example: 0
 *         allowsComments:
 *           type: boolean
 *           example: true
 *
 *     PostSuccessResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         message:
 *           type: string
 *         data:
 *           $ref: '#/components/schemas/Post'
 *
 *     PostsListResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         message:
 *           type: string
 *         results:
 *           type: integer
 *           example: 2
 *         data:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Post'
 *
 *     PostDeleteResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         message:
 *           type: string
 *           example: "Post deleted successfully"
 *
 *     PostErrorResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: false
 *         message:
 *           type: string
 *           example: "Post not found"
 *
 *   parameters:
 *     PostId:
 *       name: id
 *       in: path
 *       required: true
 *       description: Post MongoDB ObjectId
 *       schema:
 *         type: string
 *         example: "675abc123456789012345678"
 *
 * paths:
 *   /post:
 *     post:
 *       summary: Create a new post
 *       tags: [Post]
 *       security:
 *         - accessCookie: []
 *       requestBody:
 *         required: true
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CreatePostRequest'
 *       responses:
 *         '201':
 *           description: Post created successfully
 *           content:
 *             application/json:
 *               schema:
 *                 $ref: '#/components/schemas/PostSuccessResponse'
 *         '400':
 *           description: Invalid post content or user ID
 *         '401':
 *           description: Unauthorized
 *         '500':
 *           description: Internal server error
 *
 *     get:
 *       summary: Get all posts created by the authenticated user
 *       tags: [Post]
 *       security:
 *         - accessCookie: []
 *       responses:
 *         '200':
 *           description: Posts retrieved successfully
 *           content:
 *             application/json:
 *               schema:
 *                 $ref: '#/components/schemas/PostsListResponse'
 *         '401':
 *           description: Unauthorized
 *         '500':
 *           description: Internal server error
 *
 *   /post/{id}:
 *     get:
 *       summary: Get a post by ID
 *       tags: [Post]
 *       security:
 *         - accessCookie: []
 *       parameters:
 *         - $ref: '#/components/parameters/PostId'
 *       responses:
 *         '200':
 *           description: Post retrieved successfully
 *           content:
 *             application/json:
 *               schema:
 *                 $ref: '#/components/schemas/PostSuccessResponse'
 *         '400':
 *           description: Invalid post ID
 *         '401':
 *           description: Unauthorized
 *         '404':
 *           description: Post not found
 *         '500':
 *           description: Internal server error
 *
 *     patch:
 *       summary: Update a post
 *       description: Only the post owner can update the post.
 *       tags: [Post]
 *       security:
 *         - accessCookie: []
 *       parameters:
 *         - $ref: '#/components/parameters/PostId'
 *       requestBody:
 *         required: true
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UpdatePostRequest'
 *       responses:
 *         '200':
 *           description: Post updated successfully
 *           content:
 *             application/json:
 *               schema:
 *                 $ref: '#/components/schemas/PostSuccessResponse'
 *         '400':
 *           description: Invalid post ID or content
 *         '401':
 *           description: Unauthorized
 *         '403':
 *           description: You are not allowed to update this post
 *         '404':
 *           description: Post not found
 *         '500':
 *           description: Internal server error
 *
 *     delete:
 *       summary: Delete a post
 *       description: Only the post owner can delete the post. Associated comments are deleted as well.
 *       tags: [Post]
 *       security:
 *         - accessCookie: []
 *       parameters:
 *         - $ref: '#/components/parameters/PostId'
 *       responses:
 *         '200':
 *           description: Post deleted successfully
 *           content:
 *             application/json:
 *               schema:
 *                 $ref: '#/components/schemas/PostDeleteResponse'
 *         '400':
 *           description: Invalid post ID
 *         '401':
 *           description: Unauthorized
 *         '403':
 *           description: You are not allowed to delete this post
 *         '404':
 *           description: Post not found
 *         '500':
 *           description: Internal server error
 */
