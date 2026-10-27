const smoothScrollToElems = (links) => {
    const anchorsLink = document.querySelectorAll(links);

    if (anchorsLink) {
        const smoothScroll = (anchors) => {
            for (let anchor of anchors) {
                const blockID = anchor.getAttribute('href');

                anchor.addEventListener('click', (e) => {
                    e.preventDefault();
                    document.querySelector(blockID).scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                });
            };
        };

        smoothScroll(anchorsLink);
    }
};

smoothScrollToElems('.page-services .main-screen a.btn-main');
smoothScrollToElems('.page-services .design a.btn-main');
smoothScrollToElems('.page-faqs .main-screen a.btn-main');
