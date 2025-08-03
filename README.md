# AR Sunglass Try-On App

A modern Next.js 14 application that allows users to try on sunglasses using augmented reality technology powered by DeepAR SDK.

## Features

- 🕶️ **Real-time AR Try-On**: Try on sunglasses instantly with advanced face tracking
- 📱 **Mobile Responsive**: Works perfectly on all devices - smartphones, tablets, and desktops
- 🎯 **Accurate Face Tracking**: See exactly how sunglasses fit on your unique face shape
- ⚡ **Fast Performance**: Optimized for smooth AR experience
- 🎨 **Modern UI**: Beautiful, responsive design with TailwindCSS

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript + React
- **AR SDK**: DeepAR
- **Styling**: TailwindCSS
- **Deployment**: Vercel (recommended)

## Prerequisites

1. **DeepAR License Key**: Get your free license key from [DeepAR Developer Portal](https://developer.deepar.ai/)
2. **3D Sunglasses Model**: A .glb file for the sunglasses (see Models section below)
3. **Node.js**: Version 18 or higher

## Quick Start

### 1. Clone and Install

```bash
# If you haven't already cloned this repository
git clone <your-repo-url>
cd ar-sunglass

# Install dependencies
npm install
```

### 2. Environment Setup

```bash
# Copy the example environment file
cp .env.local.example .env.local

# Edit .env.local and add your DeepAR license key
NEXT_PUBLIC_DEEPAR_LICENSE_KEY=your_actual_license_key_here
```

### 3. Add 3D Models

Place your sunglasses 3D model in the `public/models/` directory:

```bash
# Create models directory (if not exists)
mkdir -p public/models

# Add your sunglasses model
# The file should be named: sunglass.glb
```

**Model Requirements:**

- Format: GLB (GL Binary)
- Face slot: "glasses" (for proper face tracking)
- Optimized for web use
- UV mapped for proper texturing

**Where to get models:**

- [DeepAR Asset Store](https://www.store.deepar.ai/)
- [DeepAR Free Filter Pack](https://docs.deepar.ai/deepar-sdk/filters#free-effects-pack-content)
- Create your own with Blender or similar 3D software

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Test AR Experience

1. Click the "Try On Sunglasses" button
2. Allow camera permissions when prompted
3. Position your face in the camera view
4. See the sunglasses appear on your face in real-time!

## Project Structure

```
ar-sunglass/
├── app/
│   ├── components/
│   │   └── ARSunglass.tsx    # Main AR component
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Homepage with AR button
│   └── globals.css           # Global styles
├── public/
│   └── models/
│       ├── sunglass.glb      # 3D sunglasses model
│       └── README.md         # Model instructions
├── .env.local.example        # Environment variables template
├── package.json              # Dependencies
└── README.md                 # This file
```

## Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**: Upload your code to a GitHub repository

2. **Connect to Vercel**:

   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Add environment variable: `NEXT_PUBLIC_DEEPAR_LICENSE_KEY`

3. **Deploy**: Vercel will automatically build and deploy your app

### Deploy to Other Platforms

For other platforms (Netlify, Railway, etc.), make sure to:

1. Set the `NEXT_PUBLIC_DEEPAR_LICENSE_KEY` environment variable
2. Ensure your domain is added to your DeepAR license key settings
3. Upload your 3D models to the `public/models/` directory

## Environment Variables

| Variable                         | Description             | Required |
| -------------------------------- | ----------------------- | -------- |
| `NEXT_PUBLIC_DEEPAR_LICENSE_KEY` | Your DeepAR license key | Yes      |

## Troubleshooting

### Common Issues

1. **"DeepAR license key not found"**

   - Make sure you've added `NEXT_PUBLIC_DEEPAR_LICENSE_KEY` to your `.env.local` file
   - Restart your development server after adding the environment variable

2. **"Failed to initialize AR"**

   - Check that your camera permissions are enabled
   - Ensure you're using HTTPS (required for camera access)
   - Try refreshing the page

3. **"Model not found"**

   - Verify that `sunglass.glb` exists in `public/models/`
   - Check that the model file is properly formatted (GLB format)

4. **Performance Issues**
   - Ensure your 3D model is optimized for web use
   - Check that you're using a modern browser with WebGL support
   - Try on a device with better hardware

### Browser Compatibility

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## Development

### Adding New Sunglasses Models

1. Add your new .glb file to `public/models/`
2. Update the AR component to load different models
3. Add UI controls to switch between models

### Customizing the UI

The app uses TailwindCSS for styling. You can customize:

- Colors in `tailwind.config.js`
- Layout in `app/page.tsx`
- AR interface in `app/components/ARSunglass.tsx`

## License

This project is licensed under the MIT License. See the LICENSE file for details.

## Support

- **DeepAR Documentation**: [docs.deepar.ai](https://docs.deepar.ai/)
- **DeepAR Developer Portal**: [developer.deepar.ai](https://developer.deepar.ai/)
- **Next.js Documentation**: [nextjs.org/docs](https://nextjs.org/docs)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

Built with ❤️ using Next.js 14 and DeepAR
