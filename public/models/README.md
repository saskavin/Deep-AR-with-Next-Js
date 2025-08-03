# 3D Models Directory

Place your sunglasses 3D models (.glb files) in this directory.

## Required Files:

- `sunglass.glb` - The main sunglasses model for AR try-on

## Model Requirements:

- Format: GLB (GL Binary)
- Face slot: "glasses" (for proper face tracking)
- Optimized for web (compressed textures, reasonable polygon count)
- UV mapped for proper texturing

## Where to get models:

1. Create your own with Blender or similar 3D software
2. Download from DeepAR asset store: https://www.store.deepar.ai/
3. Use free models from DeepAR filter pack: https://docs.deepar.ai/deepar-sdk/filters#free-effects-pack-content

## Example model structure:

```
public/models/
├── sunglass.glb          # Main sunglasses model
├── sunglass_aviator.glb  # Additional styles
├── sunglass_round.glb    # Additional styles
└── README.md            # This file
```

Note: Make sure your .glb files are properly optimized for web use and include the correct face tracking slots for DeepAR integration.
