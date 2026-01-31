const $ = document;

function getElementByClass(element) {
    return $.querySelector(`.${element}`);
}

// Dom Elements
const desktop_share_btn = getElementByClass('desktop-share-btn');
const mobile_share_btn = getElementByClass('mobile-share-btn');
const owner_profile_container = getElementByClass('owner-profile-container');
const mobile_share_container = getElementByClass('mobile-share-container');
const desktop_share_container = getElementByClass('desktop-share-container');
const article_container = getElementByClass('article-container');

// controling variables
let is_mobile_mode;

window.addEventListener('resize', ()=> {
    is_mobile_mode = document.documentElement.clientWidth < 1024;
    if(is_mobile_mode == false) {
        owner_profile_container.classList.remove('hidden');
        mobile_share_container.classList.add('hidden')
    }
    else {
        desktop_share_container.classList.add('hidden');
    }
})

desktop_share_btn.addEventListener('click', ()=> {
    if(document.documentElement.clientWidth < 1024){
        owner_profile_container.classList.add('hidden');
        mobile_share_container.classList.remove('hidden');
    }
    else {
        desktop_share_container.classList.toggle('hidden');
    }
    
})

mobile_share_btn.addEventListener('click', ()=> {
    owner_profile_container.classList.remove('hidden');
    mobile_share_container.classList.add('hidden');
})
