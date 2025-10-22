    document.addEventListener('DOMContentLoaded', () => {
        const scrollButton = document.getElementById('scrollToSectionButton');
        const targetSection = document.getElementById('targetSection');

        if (scrollButton && targetSection) {
            scrollButton.addEventListener('click', () => {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            });
        }
    });

    document.addEventListener('DOMContentLoaded', () => {
        const scrollButton = document.getElementById('scrollToSectionButton2');
        const targetSection = document.getElementById('targetSection2');

        if (scrollButton && targetSection) {
            scrollButton.addEventListener('click', () => {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            });
        }
    });

    document.addEventListener('DOMContentLoaded', () => {
        const scrollButton = document.getElementById('scrollToSectionButton3');
        const targetSection = document.getElementById('targetSection3');

        if (scrollButton && targetSection) {
            scrollButton.addEventListener('click', () => {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            });
        }
    });

    document.addEventListener('DOMContentLoaded', () => {
        const scrollButton = document.getElementById('scrollToSectionButton4');
        const targetSection = document.getElementById('targetSection4');

        if (scrollButton && targetSection) {
            scrollButton.addEventListener('click', () => {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            });
        }
    });

    document.addEventListener('DOMContentLoaded', () => {
        const scrollButton = document.getElementById('scrollToSectionButton5');
        const targetSection = document.getElementById('targetSection5');

        if (scrollButton && targetSection) {
            scrollButton.addEventListener('click', () => {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            });
        }
    });

    document.addEventListener('DOMContentLoaded', () => {
        const scrollButton = document.getElementById('scrollToSectionButtonSame');
        const targetSection = document.getElementById('targetSection');

        if (scrollButton && targetSection) {
            scrollButton.addEventListener('click', () => {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            });
        }
    });

        document.addEventListener('DOMContentLoaded', () => {
        const scrollButton = document.getElementById('scrollToSectionButton3Same');
        const targetSection = document.getElementById('targetSection3');

        if (scrollButton && targetSection) {
            scrollButton.addEventListener('click', () => {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            });
        }
    });




    function display(){
        let html;
        html = `
            <div class="right-nav" id="menu-icon">
                <p><a href="#second" class="link" id="scrollToSectionButton2">About</a></p>
                <p><a href="#third" class="link" id="scrollToSectionButton3">Works</a></p>
                <p><a href="#fourth" class="link" id="scrollToSectionButton4">Reviews</a></p>
                <p><a href="#fifth" class="link" id="scrollToSectionButton5">Contacts</a></p>
            </div>
        `;
       
        document.getElementById("menu-icon").innerHTML = html;
    }



    