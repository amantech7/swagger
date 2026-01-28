/**
 * @swagger
 * tags:
 *   name: Protected
 *   description: Protected routes
 */

/**
 * @swagger
 * /protected:
 *   get:
 *     summary: Protected route
 *     tags: [Protected]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Access Granted
 */
