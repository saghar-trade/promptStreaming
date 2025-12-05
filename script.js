const askBtn=document.getElementById('askBtn');
const anserDiv=document.getElementById('answer');

async function fetchAnswer(question){
    if (!("LanguageModel" in self)){
        anserDiv.innerText="LanguageModel API not supported in this browser.";
        return;  
    }
    const session=await LanguageModel.create();
    const response=await session.Prompt(question);
    anserDiv.innerText=response.text;
    session.destroy();
}
askBtn.addEventListener('click', () => {
    const question = document.getElementById('userQuestion').value;
    if (question) {
        anserDiv.innerText = "در حال دریافت پاسخ...";
    fetchAnswer(question);
}else{
    anserDiv.innerText="لطفا یک سوال وارد کنید.";
}
}
);