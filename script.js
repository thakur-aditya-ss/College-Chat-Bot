document.addEventListener("DOMContentLoaded", function() {
    const chatbox = document.querySelector(".chatbox");
    const chatInput = document.querySelector(".chat-input textarea");
    const sendBtn = document.getElementById("send-btn");

    // A hardcoded knowledge base for the chatbot with more search options
    const chatbotResponses = {
        // --- General Queries ---
        "hello": "Hello! How can I help you with your college queries today?",
        "hi": "Hi there! What's on your mind?",
        "hey": "Hey! How can I assist you?",
        "how are you": "I'm a Your Bot, but I'm doing great! Thanks for asking.",
        "bye": "Goodbye! Feel free to come back if you have more questions.",
        "thank you": "You're welcome! Happy to help.",
        "thanks": "You're welcome!",
        
        // --- Admissions & Courses ---
        "what courses do you offer": "We offer a wide range of courses, including B.Tech in Computer Science, Mechanical Engineering, and Civil Engineering. You can check our official website for the full list!",
        "what is the admission process": "The admission process involves filling out the online application form, a written entrance exam, and a personal interview. For more details, please visit the admissions section on our website.",
        "when are the admissions open": "Admissions for the upcoming academic year typically open in May. Please keep an eye on our website for official announcements.",
        "what are the eligibility criteria": "The eligibility criteria for most programs is a minimum of 60% in your 12th-grade board exams. Specific requirements may vary by course.",
        "how to apply online": "You can apply online through our official college portal. The link is available on the homepage.",
        "can i get a scholarship": "Yes, we offer various scholarships based on academic merit and financial need. You can find more information and application forms on our website.",
        
        // --- Campus & Facilities ---
        "tell me about your campus": "Our campus is spread over 50 acres with state-of-the-art facilities, including a library, sports complex, and modern labs.",
        "do you have a hostel facility": "Yes, we have separate, well-maintained hostel facilities for both male and female students on campus. The fees and rules are detailed on our website.",
        "what is the library timing": "The college library is open from 9 AM to 7 PM, Monday to Saturday. It remains closed on Sundays and public holidays.",
        "what kind of sports facilities are there": "We have excellent sports facilities, including a football ground, cricket pitch, basketball court, and a gymnasium. We also have coaches for various sports.",
        "are there any clubs or student organizations": "Yes, we have numerous student clubs and organizations, ranging from technical clubs like the 'Robotics Club' to cultural clubs like the 'Dance Society.'",
        "is there a canteen on campus": "Yes, we have a multi-cuisine canteen that serves a variety of hygienic and affordable food options.",

        // --- Fees & Placements ---
        "what is the fee structure": "The fee structure varies by course. You can find a detailed breakdown on the 'Fees' page of our official college website.",
        "what about placements": "We have a dedicated placement cell that ensures excellent placement opportunities for our students. Our graduates are working in top companies like TCS, Infosys, and Wipro.",
        "which companies visit the campus": "Some of the top companies that visit our campus for placements include Infosys, Wipro, TCS, Amazon, and Capgemini.",
        "what is the average placement package": "The average placement package for our engineering students is around 6 lakhs per annum.",
        
        // --- Administration & Contact ---
        "who is the director": "Our college director is Mr. Ratnesh Singh. He is an esteemed academician with over 20 years of experience.",
        "what is the contact number": "You can contact our admissions office at +91-1234567890 for any queries.",
        "what is the college email id": "You can send an email to knipssfaridipur@college.edu for general inquiries.",
        
        "default": "Sorry, I didn't understand that. Could you please rephrase?"
    };

    const createChatLi = (message, className) => {
        const chatLi = document.createElement("div");
        chatLi.classList.add("chat", className);
        let chatContent = `<p>${message}</p>`;
        chatLi.innerHTML = chatContent;
        return chatLi;
    };

    const getChatbotResponse = (userMessage) => {
        const lowerCaseMessage = userMessage.toLowerCase();
        let response = "default";
        
        for (const key in chatbotResponses) {
            if (lowerCaseMessage.includes(key)) {
                response = key;
                break;
            }
        }
        
        return chatbotResponses[response];
    };

    const handleChat = () => {
        const userMessage = chatInput.value.trim();
        if (!userMessage) return;

        chatbox.appendChild(createChatLi(userMessage, "outgoing"));
        chatbox.scrollTo(0, chatbox.scrollHeight);
        
        chatInput.value = "";
        const incomingChatLi = createChatLi("Thinking...", "incoming");
        chatbox.appendChild(incomingChatLi);
        chatbox.scrollTo(0, chatbox.scrollHeight);
        
        setTimeout(() => {
            const botResponse = getChatbotResponse(userMessage);
            incomingChatLi.querySelector("p").textContent = botResponse;
            chatbox.scrollTo(0, chatbox.scrollHeight);
        }, 500);
    };

    sendBtn.addEventListener("click", handleChat);
    chatInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleChat();
        }
    });
});