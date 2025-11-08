/* Default editable config (kept as in original) */
const defaultConfig = {
  app_title: "DeepPhish Guardian",
  tagline: "Advanced Threat Detection Suite",
  url_scanner_title: "URL Malware Scanner",
  phishing_detector_title: "Phishing Detector",
  media_checker_title: "Media Authenticity",
  news_verifier_title: "News Veracity Checker"
};

let analysisResults = {};

/* ---------- Module wiring (button -> function) ---------- */
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('malware-btn').addEventListener('click', scanMalware);
  document.getElementById('phishing-btn').addEventListener('click', detectPhishing);
  document.getElementById('media-btn').addEventListener('click', checkMediaAuthenticity);
  document.getElementById('news-btn').addEventListener('click', verifyNews);
  document.getElementById('quick-btn').addEventListener('click', runQuickAnalysis);
  document.getElementById('media-upload-btn').addEventListener('click', () => document.getElementById('media-file').click());
  document.getElementById('media-file').addEventListener('change', handleMediaUpload);

  // Initialize Element SDK if available
  if (window.elementSdk) {
    window.elementSdk.init({
      defaultConfig,
      onConfigChange,
      mapToCapabilities,
      mapToEditPanelValues
    });
  }
});

/* ---------- Interaction functions (same logic as your original file) ---------- */
async function scanMalware() {
  const url = document.getElementById('malware-url').value;
  if (!url) {
    alert('Please enter a URL to scan');
    return;
  }

  const resultDiv = document.getElementById('malware-result');
  resultDiv.className = 'p-4 rounded-lg border-2 pulse-animation';
  resultDiv.innerHTML = '<div class="flex items-center"><span class="animate-spin mr-2">⏳</span> Scanning for malware...</div>';
  resultDiv.classList.remove('hidden');

  await new Promise(resolve => setTimeout(resolve, 2000));
  const analysis = analyzeMalwareURL(url);
  analysisResults.malware = analysis;

  resultDiv.classList.remove('pulse-animation');
  resultDiv.className = `p-4 rounded-lg border-2 ${getThreatClass(analysis.score)}`;
  resultDiv.innerHTML = `
    <div class="flex justify-between items-center mb-2">
      <span class="font-bold">${analysis.label}</span>
      <span class="text-sm font-semibold">${analysis.score}/100</span>
    </div>
    <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
      <div class="progress-bar h-2 rounded-full ${getProgressColor(analysis.score)}" style="width: ${analysis.score}%"></div>
    </div>
    <p class="text-sm">${analysis.explanation}</p>
    <div class="mt-2 text-xs text-gray-600">Checks: ${analysis.checks.join(', ')}</div>
  `;
}

async function detectPhishing() {
  const url = document.getElementById('phishing-url').value;
  if (!url) {
    alert('Please enter a URL to check');
    return;
  }

  const resultDiv = document.getElementById('phishing-result');
  resultDiv.className = 'p-4 rounded-lg border-2 pulse-animation';
  resultDiv.innerHTML = '<div class="flex items-center"><span class="animate-spin mr-2">⏳</span> Analyzing for phishing patterns...</div>';
  resultDiv.classList.remove('hidden');

  await new Promise(resolve => setTimeout(resolve, 1800));
  const analysis = analyzePhishingURL(url);
  analysisResults.phishing = analysis;

  resultDiv.classList.remove('pulse-animation');
  resultDiv.className = `p-4 rounded-lg border-2 ${getThreatClass(analysis.score)}`;
  resultDiv.innerHTML = `
    <div class="flex justify-between items-center mb-2">
      <span class="font-bold">${analysis.label}</span>
      <span class="text-sm font-semibold">${analysis.score}/100</span>
    </div>
    <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
      <div class="progress-bar h-2 rounded-full ${getProgressColor(analysis.score)}" style="width: ${analysis.score}%"></div>
    </div>
    <p class="text-sm">${analysis.explanation}</p>
    <div class="mt-2 text-xs text-gray-600">Checks: ${analysis.checks.join(', ')}</div>
  `;
}

async function checkMediaAuthenticity() {
  const file = document.getElementById('media-file').files[0];
  const url = document.getElementById('media-url').value;

  if (!file && !url) {
    alert('Please upload a file or enter a media URL');
    return;
  }

  const resultDiv = document.getElementById('media-result');
  resultDiv.className = 'p-4 rounded-lg border-2 pulse-animation';
  resultDiv.innerHTML = '<div class="flex items-center"><span class="animate-spin mr-2">⏳</span> Analyzing media authenticity...</div>';
  resultDiv.classList.remove('hidden');

  await new Promise(resolve => setTimeout(resolve, 3000));
  const analysis = analyzeMediaAuthenticity(file || url);
  analysisResults.media = analysis;

  resultDiv.classList.remove('pulse-animation');
  resultDiv.className = `p-4 rounded-lg border-2 ${getThreatClass(analysis.score)}`;
  resultDiv.innerHTML = `
    <div class="flex justify-between items-center mb-2">
      <span class="font-bold">${analysis.label}</span>
      <span class="text-sm font-semibold">${analysis.score}/100</span>
    </div>
    <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
      <div class="progress-bar h-2 rounded-full ${getProgressColor(analysis.score)}" style="width: ${analysis.score}%"></div>
    </div>
    <p class="text-sm">${analysis.explanation}</p>
    <div class="mt-2 text-xs text-gray-600">Checks: ${analysis.checks.join(', ')}</div>
  `;
}

async function verifyNews() {
  const url = document.getElementById('news-url').value;
  const text = document.getElementById('news-text').value;

  if (!url && !text) {
    alert('Please enter a news URL or paste article text');
    return;
  }

  const resultDiv = document.getElementById('news-result');
  resultDiv.className = 'p-4 rounded-lg border-2 pulse-animation';
  resultDiv.innerHTML = '<div class="flex items-center"><span class="animate-spin mr-2">⏳</span> Verifying news authenticity...</div>';
  resultDiv.classList.remove('hidden');

  await new Promise(resolve => setTimeout(resolve, 2500));
  const analysis = analyzeNewsVeracity(url || text);
  analysisResults.news = analysis;

  resultDiv.classList.remove('pulse-animation');
  resultDiv.className = `p-4 rounded-lg border-2 ${getThreatClass(analysis.score)}`;
  resultDiv.innerHTML = `
    <div class="flex justify-between items-center mb-2">
      <span class="font-bold">${analysis.label}</span>
      <span class="text-sm font-semibold">${analysis.score}/100</span>
    </div>
    <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
      <div class="progress-bar h-2 rounded-full ${getProgressColor(analysis.score)}" style="width: ${analysis.score}%"></div>
    </div>
    <p class="text-sm">${analysis.explanation}</p>
    <div class="mt-2 text-xs text-gray-600">Checks: ${analysis.checks.join(', ')}</div>
  `;
}

async function runQuickAnalysis() {
  const input = document.getElementById('quick-input').value;
  if (!input) {
    alert('Please enter something to analyze');
    return;
  }

  if (input.startsWith('http')) {
    document.getElementById('malware-url').value = input;
    document.getElementById('phishing-url').value = input;
    await scanMalware();
    await detectPhishing();
  } else {
    document.getElementById('news-text').value = input;
    await verifyNews();
  }

  generateComprehensiveReport();
}

function generateComprehensiveReport() {
  const reportDiv = document.getElementById('comprehensive-report');
  const contentDiv = document.getElementById('report-content');

  if (Object.keys(analysisResults).length === 0) return;

  let totalScore = 0;
  let moduleCount = 0;
  let reportHTML = '<div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">';

  Object.entries(analysisResults).forEach(([module, result]) => {
    totalScore += result.score;
    moduleCount++;
    reportHTML += `
      <div class="p-4 rounded-lg border ${getThreatClass(result.score)}">
        <h4 class="font-bold capitalize">${module} Analysis</h4>
        <div class="flex justify-between items-center mt-2">
          <span>${result.label}</span>
          <span class="font-bold">${result.score}/100</span>
        </div>
        <div class="w-full bg-gray-200 rounded-full h-2 mt-2">
          <div class="progress-bar h-2 rounded-full ${getProgressColor(result.score)}" style="width: ${result.score}%"></div>
        </div>
      </div>
    `;
  });

  reportHTML += '</div>';

  const avgScore = Math.round(totalScore / moduleCount);
  const recommendation = getRecommendation(avgScore);

  reportHTML += `
    <div class="bg-gray-50 p-6 rounded-lg">
      <h4 class="text-xl font-bold mb-4">Overall Threat Assessment</h4>
      <div class="flex items-center justify-between mb-4">
        <span class="text-lg">Aggregate Score:</span>
        <span class="text-2xl font-bold">${avgScore}/100</span>
      </div>
      <div class="w-full bg-gray-200 rounded-full h-4 mb-4">
        <div class="progress-bar h-4 rounded-full ${getProgressColor(avgScore)}" style="width: ${avgScore}%"></div>
      </div>
      <div class="p-4 rounded-lg ${getThreatClass(avgScore)}">
        <h5 class="font-bold mb-2">Recommendation:</h5>
        <p>${recommendation}</p>
      </div>
    </div>
  `;

  contentDiv.innerHTML = reportHTML;
  reportDiv.classList.remove('hidden');
  reportDiv.scrollIntoView({ behavior: 'smooth' });
}

/* ---------- Analysis logic copied from original ---------- */
function analyzeMalwareURL(url) {
  let score = 0;
  let checks = [];
  let issues = [];

  if (!url.startsWith('https://')) {
    score += 25;
    issues.push('non-HTTPS connection');
  }
  checks.push('HTTPS protocol');

  const suspiciousExts = ['.exe', '.scr', '.bat', '.com', '.pif', '.zip'];
  if (suspiciousExts.some(ext => url.toLowerCase().includes(ext))) {
    score += 30;
    issues.push('suspicious file extension');
  }
  checks.push('file extension analysis');

  const suspiciousDomains = ['bit.ly', 'tinyurl', 'shortened', 'suspicious'];
  if (suspiciousDomains.some(domain => url.toLowerCase().includes(domain))) {
    score += 20;
    issues.push('suspicious domain');
  }
  checks.push('domain reputation');

  if (url.length > 100 || (url.match(/\//g) || []).length > 5) {
    score += 15;
    issues.push('complex URL structure');
  }
  checks.push('URL structure analysis');

  checks.push('VirusTotal simulation', 'Google Safe Browsing', 'WHOIS data');

  let label, explanation;
  if (score >= 50) {
    label = "Danger";
    explanation = `High threat detected. Issues found: ${issues.join(', ')}. Avoid accessing this URL.`;
  } else if (score >= 25) {
    label = "Suspicious";
    explanation = `Moderate risk detected. Issues: ${issues.join(', ')}. Proceed with caution.`;
  } else {
    label = "Safe";
    explanation = "No significant threats detected. URL appears safe to access.";
  }

  return { label, score, explanation, checks };
}

function analyzePhishingURL(url) {
  let score = 0;
  let checks = [];
  let issues = [];

  if (/\d+\.\d+\.\d+\.\d+/.test(url)) {
    score += 40;
    issues.push('IP address instead of domain');
  }
  checks.push('IP address detection');

  const phishingKeywords = ['secure', 'verify', 'update', 'confirm', 'login', 'account'];
  const foundKeywords = phishingKeywords.filter(keyword => url.toLowerCase().includes(keyword));
  if (foundKeywords.length > 0) {
    score += foundKeywords.length * 10;
    issues.push(`suspicious keywords: ${foundKeywords.join(', ')}`);
  }
  checks.push('keyword analysis');

  const legitimateDomains = ['google', 'facebook', 'amazon', 'microsoft', 'apple'];
  const spoofingPatterns = legitimateDomains.filter(domain =>
    url.toLowerCase().includes(domain) && !url.includes(`${domain}.com`)
  );
  if (spoofingPatterns.length > 0) {
    score += 35;
    issues.push('potential domain spoofing');
  }
  checks.push('domain spoofing detection');

  const shorteners = ['bit.ly', 'tinyurl.com', 't.co', 'goo.gl'];
  if (shorteners.some(shortener => url.includes(shortener))) {
    score += 20;
    issues.push('URL shortener detected');
  }
  checks.push('URL shortener detection');

  checks.push('visual similarity analysis', 'redirect chain analysis');

  let label, explanation;
  if (score >= 60) {
    label = "Phishing";
    explanation = `High phishing risk detected. Issues: ${issues.join(', ')}. This appears to be a phishing attempt.`;
  } else if (score >= 30) {
    label = "Suspicious";
    explanation = `Potential phishing indicators found: ${issues.join(', ')}. Exercise caution.`;
  } else {
    label = "Safe";
    explanation = "No significant phishing indicators detected. URL appears legitimate.";
  }

  return { label, score, explanation, checks };
}

function analyzeMediaAuthenticity(media) {
  let score = Math.floor(Math.random() * 40) + 10; // Simulate analysis
  let checks = ['face landmark analysis', 'compression artifacts', 'metadata examination'];
  let issues = [];

  if (typeof media === 'string' && media.includes('deepfake')) {
    score += 50;
    issues.push('deepfake indicators detected');
  }

  if (media instanceof File) {
    checks.push('frame sampling', 'temporal consistency');
    if (media.type && media.type.startsWith('video/')) {
      checks.push('eye blink analysis', 'lip sync detection');
    }
  } else {
    checks.push('reverse image search', 'source verification');
  }

  let label, explanation;
  if (score >= 70) {
    label = "Likely Fake";
    explanation = `High probability of manipulation detected. ${issues.length > 0 ? 'Issues: ' + issues.join(', ') : 'Multiple authenticity indicators suggest this media has been altered.'}`;
  } else if (score >= 40) {
    label = "Inconclusive";
    explanation = "Some indicators suggest possible manipulation, but results are not definitive. Manual review recommended.";
  } else {
    label = "Real";
    explanation = "Media appears authentic with no significant manipulation indicators detected.";
  }

  return { label, score, explanation, checks };
}

function analyzeNewsVeracity(content) {
  let score = 0;
  let checks = ['source credibility', 'publication date', 'cross-reference check'];
  let issues = [];

  const sensationalWords = ['shocking', 'unbelievable', 'exclusive', 'breaking', 'urgent', 'must read'];
  const foundWords = sensationalWords.filter(word => content.toLowerCase().includes(word.toLowerCase()));
  if (foundWords.length > 2) {
    score += 30;
    issues.push('excessive sensational language');
  }
  checks.push('sensational language analysis');

  const unreliableSources = ['fakenews', 'conspiracy', 'unverified', 'rumor'];
  if (unreliableSources.some(source => content.toLowerCase().includes(source))) {
    score += 40;
    issues.push('unreliable source indicators');
  }
  checks.push('source reputation analysis');

  if (content.toLowerCase().includes('fact') || content.toLowerCase().includes('research')) {
    score -= 10; // Reduce suspicion for fact-based content
  }
  checks.push('fact-checking APIs', 'NewsAPI verification');

  let label, explanation;
  if (score >= 50) {
    label = "Likely Fake";
    explanation = `High probability of misinformation. Issues detected: ${issues.join(', ')}. Verify with multiple reliable sources.`;
  } else if (score >= 25) {
    label = "Inconclusive";
    explanation = `Some reliability concerns: ${issues.join(', ')}. Cross-check with established news sources.`;
  } else {
    label = "Likely Real";
    explanation = "Content appears credible with no significant misinformation indicators detected.";
  }

  return { label, score, explanation, checks };
}

/* ---------- Utilities ---------- */
function getThreatClass(score) {
  if (score >= 50) return 'threat-high';
  if (score >= 25) return 'threat-medium';
  return 'threat-low';
}

function getProgressColor(score) {
  if (score >= 50) return 'bg-red-500';
  if (score >= 25) return 'bg-yellow-500';
  return 'bg-green-500';
}

function getRecommendation(score) {
  if (score >= 60) {
    return "🚨 HIGH RISK: Multiple threats detected. Do not proceed with this content/URL. Consider reporting to security authorities.";
  } else if (score >= 40) {
    return "⚠️ MODERATE RISK: Several concerning indicators found. Proceed with extreme caution and verify through alternative sources.";
  } else if (score >= 20) {
    return "⚡ LOW RISK: Minor concerns detected. Generally safe but remain vigilant and use standard security practices.";
  } else {
    return "✅ MINIMAL RISK: Content appears safe based on current analysis. Continue with normal security awareness.";
  }
}

function handleMediaUpload() {
  const file = document.getElementById('media-file').files[0];
  if (file) {
    document.getElementById('media-url').value = `Uploaded: ${file.name}`;
  }
}

/* ---------- Element SDK mapping functions (kept) ---------- */
function onConfigChange(config) {
  document.getElementById('app-title').textContent = config.app_title || defaultConfig.app_title;
  document.getElementById('tagline').textContent = config.tagline || defaultConfig.tagline;
  document.getElementById('url-scanner-title').textContent = config.url_scanner_title || defaultConfig.url_scanner_title;
  document.getElementById('phishing-detector-title').textContent = config.phishing_detector_title || defaultConfig.phishing_detector_title;
  document.getElementById('media-checker-title').textContent = config.media_checker_title || defaultConfig.media_checker_title;
  document.getElementById('news-verifier-title').textContent = config.news_verifier_title || defaultConfig.news_verifier_title;
}

function mapToCapabilities(config) {
  return {
    recolorables: [],
    borderables: [],
    fontEditable: undefined,
    fontSizeable: undefined
  };
}

function mapToEditPanelValues(config) {
  return new Map([
    ["app_title", config.app_title || defaultConfig.app_title],
    ["tagline", config.tagline || defaultConfig.tagline],
    ["url_scanner_title", config.url_scanner_title || defaultConfig.url_scanner_title],
    ["phishing_detector_title", config.phishing_detector_title || defaultConfig.phishing_detector_title],
    ["media_checker_title", config.media_checker_title || defaultConfig.media_checker_title],
    ["news_verifier_title", config.news_verifier_title || defaultConfig.news_verifier_title]
  ]);
}
