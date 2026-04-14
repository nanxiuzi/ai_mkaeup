import express, { type Request, type Response, type NextFunction } from 'express'

const router = express.Router()

// Mock saved looks data
let savedLooks = [
  {
    id: '1',
    userId: 'user1',
    name: 'Natural Look',
    styleId: '1',
    parameters: { opacity: 0.8 },
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    userId: 'user1',
    name: 'Office Look',
    styleId: '3',
    parameters: { opacity: 0.7 },
    createdAt: new Date().toISOString(),
  },
]

// Mock user preferences
let userPreferences = {
  userId: 'user1',
  skinType: 'combination',
  faceShape: 'oval',
  preferredColors: ['pink', 'purple'],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
}

/**
 * Get user's saved looks
 */
router.get('/saved-looks', (req: Request, res: Response, next: NextFunction): void => {
  try {
    const userId = req.query.userId || 'user1' // Mock user ID
    const userLooks = savedLooks.filter(look => look.userId === userId)
    
    res.status(200).json({
      success: true,
      looks: userLooks,
    })
  } catch (error) {
    next(error)
  }
})

/**
 * Save a makeup look
 */
router.post('/saved-looks', (req: Request, res: Response, next: NextFunction): void => {
  try {
    const { name, styleId, parameters } = req.body
    const userId = 'user1' // Mock user ID
    
    const newLook = {
      id: Date.now().toString(),
      userId,
      name,
      styleId,
      parameters,
      createdAt: new Date().toISOString(),
    }
    
    savedLooks.push(newLook)
    
    res.status(200).json({
      success: true,
      id: newLook.id,
    })
  } catch (error) {
    next(error)
  }
})

/**
 * Delete a saved look
 */
router.delete('/saved-looks/:id', (req: Request, res: Response, next: NextFunction): void => {
  try {
    const { id } = req.params
    savedLooks = savedLooks.filter(look => look.id !== id)
    
    res.status(200).json({
      success: true,
    })
  } catch (error) {
    next(error)
  }
})

/**
 * Get user preferences
 */
router.get('/preferences', (req: Request, res: Response, next: NextFunction): void => {
  try {
    const userId = req.query.userId || 'user1' // Mock user ID
    
    res.status(200).json({
      success: true,
      preferences: userPreferences,
    })
  } catch (error) {
    next(error)
  }
})

/**
 * Update user preferences
 */
router.put('/preferences', (req: Request, res: Response, next: NextFunction): void => {
  try {
    const { preferences } = req.body
    const userId = 'user1' // Mock user ID
    
    userPreferences = {
      ...userPreferences,
      ...preferences,
      userId,
      updatedAt: new Date().toISOString(),
    }
    
    res.status(200).json({
      success: true,
    })
  } catch (error) {
    next(error)
  }
})

export default router