document.querySelector("#copy-button")?.addEventListener("click", async () => {
	const [activeTab] = await chrome.tabs.query({
		active: true,
		currentWindow: true,
	});

	if (!activeTab) {
		alert("No active tab found!");
		return;
	}

	const url = activeTab.url;
	const localStorageData = await chrome.scripting.executeScript({
		target: { tabId: activeTab.id! },
		func: () => JSON.stringify(localStorage),
	});

	const sessionStorageData = await chrome.scripting.executeScript({
		target: { tabId: activeTab.id! },
		func: () => JSON.stringify(sessionStorage),
	});

	const tabData = {
		url,
		localStorageData: JSON.parse(localStorageData[0]?.result ?? ""),
		sessionStorageData: JSON.parse(sessionStorageData[0]?.result ?? ""),
	};

	navigator.clipboard.writeText(JSON.stringify(tabData));
});
