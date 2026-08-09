const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// ===== BRANDING =====
const BRANDING = {
  developed_by: "HJ-HACKER",
  whatsapp_channel: "https://whatsapp.com/channel/0029VbAaNJ6C1FuB0mIAx93M",
  main_site: "https://hamza-jutt-7d6.pages.dev/",
  note: "🔥 Follow HJ-HACKER for more tools, apps & tech updates!",
  version: "1.0.0"
};

// ============================================================
// ===== WEB TO APK API =====
// ============================================================

/**
 * Get APK Download Link by App Name
 * 
 * @param {string} AppName - Name of the app (e.g., WhatsApp, Facebook)
 * @returns {Object} - APK details and download URL
 */
app.get('/api/web-to-apk', async (req, res) => {
  const { AppName, name, q } = req.query;
  const appName = AppName || name || q;

  // Check if AppName is provided
  if (!appName) {
    return res.status(400).json({
      success: false,
      error: 'AppName is required',
      usage: {
        by_appname: '/api/web-to-apk?AppName=WhatsApp',
        by_name: '/api/web-to-apk?name=Facebook',
        by_q: '/api/web-to-apk?q=YouTube'
      },
      credits: BRANDING,
      example: '/api/web-to-apk?AppName=WhatsApp'
    });
  }

  try {
    const cleanAppName = appName.toString().trim();
    console.log('📱 Web to APK Search:', cleanAppName);

    // ===== CALL THE EXTERNAL WEB TO APK API =====
    const apiUrl = `https://apisaqib.vercel.app/api/v1/1068?AppName=${encodeURIComponent(cleanAppName)}`;
    console.log('🔄 Calling Web to APK API:', apiUrl);

    const response = await axios.get(apiUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept': 'application/json'
      },
      timeout: 15000
    });

    const data = response.data;
    console.log('✅ Web to APK Response received');

    // ===== CHECK IF DATA FOUND =====
    if (!data || !data.success || !data.result) {
      return res.status(404).json({
        success: false,
        error: 'No APK found for this app name',
        credits: BRANDING,
        appName: cleanAppName
      });
    }

    const result = data.result;

    // ===== FORMAT RESPONSE =====
    res.json({
      credits: BRANDING,
      status: true,
      results: {
        status: true,
        source: "Web to APK API",
        data: {
          app_name: result.appname || 'N/A',
          app_icon: result.appicon || null,
          developer: result.developer || 'N/A',
          download_url: result.download_url || null,
          mimetype: result.mimetype || 'application/vnd.android.package-archive',
          package_name: result.package_name || null,
          size: result.size || null,
          version: result.version || null
        },
        timestamp: new Date().toISOString()
      }
    });

  } catch (error) {
    console.error('❌ Web to APK Error:', error.message);
    
    let errorMessage = 'Failed to fetch APK details. Please try again later.';
    if (error.code === 'ECONNABORTED') {
      errorMessage = 'Request timeout. The server is taking too long to respond.';
    } else if (error.response?.status === 400) {
      errorMessage = 'Invalid AppName. Please provide a valid app name.';
    } else if (error.response?.status === 404) {
      errorMessage = 'App not found. Please check the app name.';
    }

    res.status(500).json({
      success: false,
      error: errorMessage,
      credits: BRANDING,
      debug: {
        appName: cleanAppName,
        error_details: error.message
      }
    });
  }
});

// ============================================================
// ===== HOME PAGE =====
// ============================================================
app.get('/', (req, res) => {
  res.json({
    name: "HJ-HACKER Web to APK API",
    version: "1.0.0",
    status: "🟢 Online",
    developer: "HJ-HACKER",
    website: "https://hamza-jutt-7d6.pages.dev/",
    whatsapp: "https://whatsapp.com/channel/0029VbAaNJ6C1FuB0mIAx93M",
    endpoints: {
      web_to_apk: "/api/web-to-apk?AppName=APP_NAME"
    },
    examples: {
      whatsapp: "/api/web-to-apk?AppName=WhatsApp",
      facebook: "/api/web-to-apk?AppName=Facebook",
      youtube: "/api/web-to-apk?AppName=YouTube",
      instagram: "/api/web-to-apk?AppName=Instagram"
    }
  });
});

// ============================================================
// ===== 404 HANDLER =====
// ============================================================
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found. Available endpoint: /api/web-to-apk',
    credits: BRANDING,
    available_endpoints: {
      web_to_apk: "/api/web-to-apk?AppName=APP_NAME"
    },
    examples: {
      whatsapp: "/api/web-to-apk?AppName=WhatsApp",
      facebook: "/api/web-to-apk?AppName=Facebook"
    }
  });
});

// ============================================================
// ===== START SERVER =====
// ============================================================
app.listen(PORT, () => {
  console.log(`🚀 HJ-HACKER Web to APK API running on port ${PORT}`);
  console.log(`🌐 Website: https://hamza-jutt-7d6.pages.dev/`);
  console.log(`📱 WhatsApp Channel: ${BRANDING.whatsapp_channel}`);
  console.log(`\n📌 Endpoint:`);
  console.log(`  → Web to APK:  /api/web-to-apk?AppName=WhatsApp`);
});
