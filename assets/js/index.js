
// WRITE YOUR JS CODE HERE
const API_KEY = "HYxs0bIxOUlVwkLOU4ZsBesP9Fd7Qlbd7fAwyxon";
const apodDate = document.getElementById('apod-date');
const apodDateInput = document.getElementById('apod-date-input');
const apodImage = document.getElementById('apod-image');

const apodLoading = document.getElementById('apod-loading');
const apodTitle = document.getElementById('apod-title');
const apodDateDetail = document.getElementById('apod-date-detail');
const apodExplanation = document.getElementById('apod-explanation');
const apodCopyright = document.getElementById('apod-copyright')

const apodDateInfo = document.getElementById('apod-date-info');
const apodMediaType = document.getElementById('apod-media-type');

async function getSpaceToday(selectedDate){

    try {
        apodImage.classList.add('hidden')
        apodLoading.classList.remove('hidden')
        let url = `https://ll.thespacedevs.com/2.3.0/launches/7e36b745-9e50-43ce-9911-ee33aa540f72/?format=json`
        if(selectedDate){
            url += `date${selectedDate}`
        }

        const reponse = await fetch (url);
        const data = await reponse.json()
        // displayData(data)
    }
    catch(error){
        console.log();
        
    }
    finally{
apodImage.classList.remove('hidden')
        apodLoading.classList.add('hidden')
    }
}

getSpaceToday()

function displayData(data){

    let todayDate = new Date(data.date).toLocaleString('en-us',{
        month: 'long',
        day: '2-digit',
        year: 'numeric'
    })

     let custom = new Date(data.date).toLocaleString('en-us',{
        month: 'short',
        day: '2-digit',
        year: 'numeric'
    })
    apodDate.innerHTML = ` Astronomy Picture of the Day - ${todayDate}`
    apodDateInput.value =`${yyy}-${mm}-${dd}` ;
    apodDateInput.max = `${yyy}-${mm}-${dd}`;
    apodDateInput.nextElementSibling.innerHTML = custom;
    if(data.media_type == 'image'){

        apodImage.setAttribute('src',data.hdurl)
    }
    apodTitle.innerHTML = data.title
    apodExplanation.innerHTML = data.explanation
    apodDateDetail.innerHTML = `<i class="far fa-calendar mr-2"></i>${todayDate}`
    apodCopyright.innerHTML = ` &copy; ${data.copyright}`
    apodMediaType.innerHTML = data.media_type
}
apodDateInput.addEventListener('change' , function(){
const selectedDate = this.value;
if (!selectedDate) return;
getSpaceToday(selectedDate)
})
const today = new Date().toLocaleString('en-us',{
month: '2-digit',
day : '2-digit',
year : 'numeric'

})
const parts = today.split('/'); ['12','31','2025']
console.log(parts);
const mm = parts[0].padStart(2,0)
const dd = parts[1].padStart(2,0)
const yyy = parts[2]
console.log(`${yyy}-${mm}-${dd}`);

const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.app-section');
navLinks.forEach(function(link){
    link.addEventListener('click', function(){
const targetSection = this.dataset.section
sections.forEach(section=>{
        section.classList.add('hidden')
    })
     navLinks.forEach(link=>{
    link.classList.remove('active')
   })
   document.querySelector(`.app-section[data-section=${targetSection}]`).classList.remove('hidden')
   this.classList.add('active')
    })
  
})


