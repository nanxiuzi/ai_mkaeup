import express, { type Request, type Response, type NextFunction } from 'express'

const router = express.Router()

// Mock makeup styles data
const makeupStyles = [
  { id: '1', name: 'Natural', description: 'Light, everyday makeup look', preview: 'natural-preview.jpg', isPremium: false },
  { id: '2', name: 'Glam', description: 'Bold, dramatic makeup for special occasions', preview: 'glam-preview.jpg', isPremium: false },
  { id: '3', name: 'Office', description: 'Professional, polished look', preview: 'office-preview.jpg', isPremium: false },
  { id: '4', name: 'Date Night', description: 'Romantic, alluring makeup', preview: 'date-night-preview.jpg', isPremium: true },
  { id: '5', name: 'Party', description: 'Fun, vibrant makeup for celebrations', preview: 'party-preview.jpg', isPremium: true },
]

/**
 * Get available makeup styles
 */
router.get('/styles', (req: Request, res: Response, next: NextFunction): void => {
  try {
    res.status(200).json({
      success: true,
      styles: makeupStyles,
    })
  } catch (error) {
    next(error)
  }
})

/**
 * Apply makeup to image
 */
router.post('/apply', (req: Request, res: Response, next: NextFunction): void => {
  try {
    const { image, styleId, parameters } = req.body
    
    // In a real app, we would process the image and apply makeup
    // For now, we'll just return a mock response
    res.status(200).json({
      success: true,
      result: 'processed-image-url.jpg',
    })
  } catch (error) {
    next(error)
  }
})

export default router