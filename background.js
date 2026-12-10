// Araç çubuğu simgesine (veya Alt+Shift+K) basılınca:
// Instagram sekmesindeysek paneli aç/kapat, değilsek Instagram'ı panel açık halde yeni sekmede aç.
const IG = 'https://www.instagram.com/';
const HASH = '#tum-kaydedilenler';

chrome.action.onClicked.addListener(async (tab) => {
  if (tab && tab.id && tab.url && tab.url.startsWith(IG)) {
    try {
      await chrome.tabs.sendMessage(tab.id, { type: 'igs-toggle' });
      return;
    } catch (e) {
      // Sekme eklenti kurulmadan önce açılmış: betiği şimdi enjekte et.
      try {
        await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ['content.js'] });
        await chrome.tabs.sendMessage(tab.id, { type: 'igs-toggle' });
        return;
      } catch (e2) {
        // Aşağıdaki yeni sekmeye düş.
      }
    }
  }
  chrome.tabs.create({ url: IG + HASH });
});
