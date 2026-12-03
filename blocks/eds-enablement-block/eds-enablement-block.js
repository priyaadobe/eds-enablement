export default function decorate(block) {
  [...block.children].forEach((row) => {
    const [image, text] = row.children;
    if (row.children.length === 2 && image.querySelector('img') && text.textContent.trim()) {
      row.classList.add('eds-enablement-paired');
    }
  });
}
