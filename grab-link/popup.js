document.addEventListener('DOMContentLoaded', () => {
  const linkList = document.getElementById('linkList');
  const copyBtn = document.getElementById('copyBtn');
  const tabsContainer = document.getElementById('tabsContainer');
  const noLinksMsg = document.getElementById('noLinksMsg');

  let allLinks = [];
  let currentFilter = 'All';

  // Inject script to extract links from active tab
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.scripting.executeScript({
      target: { tabId: tabs[0].id },
      func: extractLinksFromPage,
    }, (results) => {
      if (results && results[0] && results[0].result) {
        allLinks = results[0].result;
        generateTabs();
        renderLinks();
      }
    });
  });

  function getCategoryForUrl(url) {
    try {
      const urlObj = new URL(url);
      const host = urlObj.hostname.toLowerCase();

      if (host.includes('drive.google.com') || host.includes('drive.usercontent.google.com')) {
        return 'Google Drive';
      }
      if (host.includes('youtube.com') || host.includes('youtu.be')) {
        return 'YouTube';
      }
      if (host.includes('chatgpt.com') || host.includes('chat.openai.com')) {
        return 'ChatGPT';
      }
      
      // Default to the domain name (without www)
      return host.replace(/^www\./, '');
    } catch (e) {
      return 'Other';
    }
  }

  function generateTabs() {
    // Determine unique categories
    const categories = new Set();
    allLinks.forEach(url => categories.add(getCategoryForUrl(url)));
    
    // Clear tabs container
    tabsContainer.innerHTML = '';
    
    // Create 'All' tab
    createTabButton('All', true);
    
    // Create tab for each category found
    Array.from(categories).sort().forEach(category => {
      createTabButton(category, false);
    });
  }

  function createTabButton(category, isActive) {
    const btn = document.createElement('button');
    btn.className = `tab-btn ${isActive ? 'active' : ''}`;
    btn.textContent = category;
    btn.dataset.filter = category;
    
    btn.addEventListener('click', (e) => {
      // Remove active class from all
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      // Add active class to clicked
      e.target.classList.add('active');
      currentFilter = category;
      renderLinks();
    });
    
    tabsContainer.appendChild(btn);
  }

  // Copy button listener
  copyBtn.addEventListener('click', () => {
    const visibleLinks = getFilteredLinks();
    if (visibleLinks.length > 0) {
      const textToCopy = visibleLinks.join('\n');
      navigator.clipboard.writeText(textToCopy).then(() => {
        const originalText = copyBtn.innerText;
        copyBtn.innerText = 'Copied!';
        setTimeout(() => {
          copyBtn.innerText = originalText;
        }, 1500);
      });
    }
  });

  function getFilteredLinks() {
    if (currentFilter === 'All') return allLinks;
    return allLinks.filter(url => getCategoryForUrl(url) === currentFilter);
  }

  function renderLinks() {
    linkList.innerHTML = '';
    const filtered = getFilteredLinks();

    if (filtered.length === 0) {
      noLinksMsg.classList.remove('hidden');
    } else {
      noLinksMsg.classList.add('hidden');
      filtered.forEach(url => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = url;
        a.textContent = url;
        a.target = "_blank"; 
        li.appendChild(a);
        linkList.appendChild(li);
      });
    }
  }
});

// Function to be injected and executed in the active tab
function extractLinksFromPage() {
  const anchors = document.querySelectorAll('a');
  const links = new Set();
  
  anchors.forEach(a => {
    const href = a.href;
    // Only grab valid http/https links
    if (href && (href.startsWith('http://') || href.startsWith('https://'))) {
      links.add(href);
    }
  });
  
  return Array.from(links);
}
