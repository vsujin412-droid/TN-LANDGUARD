const fs = require('fs');
const path = require('path');
const vm = require('vm');

console.log('--- Starting TN-LANDGUARD Production Cross-Browser Build ---');

// 1. Load local Babel standalone
const babelCode = fs.readFileSync(path.join(__dirname, 'babel.min.js'), 'utf8');
const sandbox = { window: {}, self: {}, global: {}, console };
vm.createContext(sandbox);
vm.runInContext(babelCode, sandbox);
const Babel = sandbox.Babel || sandbox.window.Babel;

console.log('✓ Babel Standalone Engine initialized successfully');

// 2. Read React and ReactDOM production UMD bundles
const reactCode = fs.readFileSync(path.join(__dirname, 'react.production.min.js'), 'utf8');
const reactDomCode = fs.readFileSync(path.join(__dirname, 'react-dom.production.min.js'), 'utf8');

console.log('✓ React 18 & ReactDOM 18 UMD runtimes loaded');

// 3. Source files in strict dependency order
const files = [
  'src/data/mockData.js',
  'src/data/mlModel.js',
  'src/components/Header.jsx',
  'src/components/Sidebar.jsx',
  'src/components/NotificationDrawer.jsx',
  'src/components/HelpGuideModal.jsx',
  'src/pages/Dashboard.jsx',
  'src/pages/LandSurvey.jsx',
  'src/pages/LandProfile.jsx',
  'src/pages/RiskAnalysis.jsx',
  'src/pages/PredictionResults.jsx',
  'src/pages/EarlyWarnings.jsx',
  'src/pages/HistoricalData.jsx',
  'src/pages/GisMap.jsx',
  'src/pages/Reports.jsx',
  'src/pages/AuditLog.jsx',
  'src/pages/Settings.jsx',
  'src/app.jsx'
];

let transpiledComponents = '';

for (const relPath of files) {
  const fullPath = path.join(__dirname, relPath);
  let content = fs.readFileSync(fullPath, 'utf8');

  // Strip ES6 module imports/exports to unify inside a single isolated closure
  content = content
    .replace(/import\s+React.*?from\s+['"][^'"]+['"];?/g, '')
    .replace(/import\s+\{[^}]+\}\s+from\s+['"][^'"]+['"];?/g, '')
    .replace(/import\s+[^;]+from\s+['"][^'"]+['"];?/g, '')
    .replace(/export\s+function\s+/g, 'function ')
    .replace(/export\s+const\s+/g, 'const ')
    .replace(/export\s+default\s+/g, 'const DefaultExport = ');

  // Transpile JSX via Babel using CLASSIC runtime (React.createElement)
  const transpiled = Babel.transform(content, {
    presets: [['react', { runtime: 'classic' }]],
    filename: relPath
  }).code;

  transpiledComponents += `\n/* ========================================= */\n/* Component: ${relPath} */\n/* ========================================= */\n` + transpiled + '\n';
}

// 4. Construct complete, self-contained, cross-browser bundle
const finalBundle = `
/**
 * TN-LANDGUARD: Tamil Nadu Land Acquisition Risk & Delay Prediction System
 * Smart India Hackathon 2026 Prototype
 * Production Cross-Browser Self-Contained Bundle
 * Compatible with Chrome, Edge, Firefox, Safari
 */

/* --- React 18 Core --- */
${reactCode}

/* --- ReactDOM 18 Core --- */
${reactDomCode}

/* --- Application Code & Error Boundary --- */
(function() {
  'use strict';
  
  const React = window.React;
  const ReactDOM = window.ReactDOM;
  const useState = React.useState;
  const useEffect = React.useEffect;
  const useRef = React.useRef;

  // Global Error Boundary to prevent blank screens in any browser
  class ErrorBoundary extends React.Component {
    constructor(props) {
      super(props);
      this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
      return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
      console.error('TN-LANDGUARD Runtime Exception Caught:', error, errorInfo);
    }

    render() {
      if (this.state.hasError) {
        return React.createElement(
          'div',
          { className: 'min-h-screen bg-slate-100 flex items-center justify-center p-6 text-slate-800 font-sans' },
          React.createElement(
            'div',
            { className: 'bg-white rounded-md border border-slate-300 shadow-xl max-w-lg w-full p-6 text-center space-y-4' },
            React.createElement(
              'div',
              { className: 'w-12 h-12 rounded-full bg-red-100 text-red-700 flex items-center justify-center mx-auto text-xl font-bold' },
              '!'
            ),
            React.createElement(
              'h2',
              { className: 'text-base font-bold text-slate-900' },
              'TN-LANDGUARD encountered an unexpected error.'
            ),
            React.createElement(
              'p',
              { className: 'text-xs text-slate-600 leading-relaxed' },
              'The system intercepted a rendering exception and protected application integrity.'
            ),
            React.createElement(
              'div',
              { className: 'flex justify-center space-x-3 pt-2' },
              React.createElement(
                'button',
                {
                  onClick: () => window.location.reload(),
                  className: 'px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold rounded text-xs transition'
                },
                'Reload Page'
              ),
              React.createElement(
                'button',
                {
                  onClick: () => {
                    try {
                      window.location.hash = '#/dashboard';
                      window.history.pushState({ page: 'dashboard' }, '', '/dashboard');
                    } catch (e) {
                      window.location.href = '/';
                    }
                    window.location.reload();
                  },
                  className: 'px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white font-semibold rounded text-xs transition shadow-xs'
                },
                'Return to Dashboard'
              )
            )
          )
        );
      }
      return this.props.children;
    }
  }

  ${transpiledComponents}

  // Safe mounting routine for all browsers
  function mountApplication() {
    const rootElement = document.getElementById('root');
    if (rootElement) {
      try {
        const root = ReactDOM.createRoot(rootElement);
        root.render(
          React.createElement(
            ErrorBoundary,
            null,
            React.createElement(App, null)
          )
        );
        console.log('✓ TN-LANDGUARD Desktop Web Application mounted successfully in ' + navigator.userAgent);
      } catch (mountErr) {
        console.error('Fatal mount error:', mountErr);
      }
    } else {
      console.error('Root mount element <div id="root"></div> not found in DOM.');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountApplication);
  } else {
    mountApplication();
  }
})();
`;

fs.writeFileSync(path.join(__dirname, 'app.bundle.js'), finalBundle, 'utf8');

// Also create dist directory and dist/index.html for npm run build / preview
const distDir = path.join(__dirname, 'dist');
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}
fs.writeFileSync(path.join(distDir, 'app.bundle.js'), finalBundle, 'utf8');

// Copy index.html and runtimes to dist
fs.copyFileSync(path.join(__dirname, 'index.html'), path.join(distDir, 'index.html'));
fs.copyFileSync(path.join(__dirname, 'react.production.min.js'), path.join(distDir, 'react.production.min.js'));
fs.copyFileSync(path.join(__dirname, 'react-dom.production.min.js'), path.join(distDir, 'react-dom.production.min.js'));

// Copy styles
const cssDir = path.join(distDir, 'src', 'styles');
if (!fs.existsSync(cssDir)) {
  fs.mkdirSync(cssDir, { recursive: true });
}
fs.copyFileSync(path.join(__dirname, 'src', 'styles', 'custom.css'), path.join(cssDir, 'custom.css'));

console.log('✓ Successfully created unified bundle app.bundle.js (' + finalBundle.length + ' bytes)');
console.log('✓ Production distribution built in dist/ with all static assets');
