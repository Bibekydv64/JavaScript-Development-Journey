let btn = document.querySelector('.btn')
let display = document.querySelector('.display')
let display_img = document.querySelector('.img')

function speak(text){
    let textSpeak = new SpeechSynthesisUtterance(text)
    textSpeak.lang = "en-US"
    textSpeak.rate = 1
    textSpeak.pitch =1
    textSpeak.volume =1
    window.speechSynthesis.speak(textSpeak)
}

function whishme(){
    let days = new Date()
    let hrs = days.getHours()

    if(hrs >= 0 && hrs < 12){
        speak('good Morning brother')
    }
    else if(hrs >= 12 && hrs < 6){
        speak('good afteroon brother')
    }
    else{
        speak('good Night brother')
    }
}
window.addEventListener('load',()=>{
    whishme()
})


let listeer = window.SpeechRecognition || window.webkitSpeechRecognition

let Recognition = new listeer()

Recognition.onresult = (event)=>{
    let transcripts = event.results[0][0].transcript.toLowerCase()
    btn.textContent = transcripts
    takecommand(transcripts)
}

btn.addEventListener('click',()=>{
    display_img.style.display = 'block'
    btn.style.display = 'none'
    Recognition.start()
})

function takecommand(message){
    display_img.style.display = 'none'
    btn.style.display = 'block'

    if(message.includes('hello') || message.includes('hey')){
        speak('hello bhai,how can i help you!')
    }
    else if(message.includes('hu r u')){
        speak('i am virtual machine,created by bibek Brother')
    }
    else if(message.includes('who are you')){
        speak('i am virtual machine,created by bibek Brother')
    }
    else if (message.includes('open youtube')){
    speak('Opening YouTube...')
    window.open('https://www.youtube.com/', '_blank')
    }
    else if (message.includes('open facebook')){
    speak('Opening facebook...')
    window.open('https://www.facebook.com/', '_blank')
    }
    else if (message.includes('open tiktok')){
    speak('Opening tiktok...')
    window.open('https://www.tiktok.com/', '_blank')
    }
    else if (message.includes('open google')){
    speak('Opening google...')
    window.open('https://www.goole.com/', '_blank')
    }
    else if(message.includes('open whatsapp')){
        speak('Opening whatsapp...')
        window.open('whatsapp://')
    }
    else if(message.includes('open calculator')){
        speak('Opening calculator...')
        window.open('calculator://')
    }
    else if(message.includes('time')){
        let time = new Date().toLocaleDateString(undefined,{hour:'numeric',minute:'numeric'})
        speak(time)
    }
    else{
        speak('this is what i found on internet regarding')
        window.open(`https://www.google.com/search?q=${message}`)
    }
}







