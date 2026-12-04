
window.loadSelectedMock = async function () {
  try {
    // Read the list of available mocks
    const response = await fetch('data/mocks.json', {
      cache: 'no-store'
    });

    if (!response.ok) {
      throw new Error('Could not load mock registry');
    }

    const registry = await response.json();

    // Select mock from the URL, or use the default
    const requestedId =
      new URLSearchParams(window.location.search).get('id')
      || registry.defaultMockId;

    const mock = registry.mocks.find(
      item => item.id === requestedId && item.active
    );

    if (!mock) {
      throw new Error('Mock not found or inactive: ' + requestedId);
    }

    // Only allow a simple JavaScript filename
    if (!/^[a-zA-Z0-9_-]+\.js$/.test(mock.file)) {
      throw new Error('Invalid mock data filename');
    }

    // Load the selected question file before the quiz starts
    await new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'data/' + mock.file;
      script.onload = resolve;
      script.onerror = () =>
        reject(new Error('Could not load question data'));

      document.head.appendChild(script);
    });

    window.EXAMFORGE_MOCK = mock;

  } catch (error) {
    document.body.innerHTML = '';

    const message = document.createElement('h3');
    message.textContent = 'Unable to load this mock: ' + error.message;
    message.style.cssText =
      'padding:30px;color:#b00020;font-family:Arial';

    document.body.appendChild(message);
    throw error;
  }
};
