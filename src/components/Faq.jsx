import { useState } from "react";

    const Faq =() => {

     const [openIndex, setOpenIndex] = useState(null);

     const toggleFaq = (index) => {
  setOpenIndex(openIndex === index ? null : index);
};
    return (
        <div className="bg-black text-white py-12 px-4 md:px-12">
            <div  className="max-w-4xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">FAQ</h2>
                <p className="text-gray-400 mb-8">Frequently asked questions answered</p>
                <div className="space-y-4">
                    <div className="border border-gray-700 rounded-lg overflow-hidden">
                        <button onClick={() => toggleFaq(0)} className="w-full text-left px-4 py-3 font-medium flex justify-between items-center hover:bg-gray-900 transition">
                            <span>1. After Payment how will the setup happen? How much time will it take?</span>
                            <span>{openIndex === 0 ? "-" : "+"}</span>
                        </button>
                        {openIndex === 0 && (
                        <div className="px-4 pb-4 text-gray-300">
                            After payment, our onboarding team will contact you within 10 minutes and guide you through the setup process, which usually completes within the same day.
                        </div>
                        )}
                    </div>
                    <div className="border border-gray-700 rounded-lg overflow-hidden">
                        <button onClick={() => toggleFaq(1)} className="w-full text-left px-4 py-3 font-medium flex justify-between items-center hover:bg-gray-900 transition">
                            <span>2. Can anyone help me to build my Chatbot?</span>
                            <span>{openIndex === 1 ? "-" : "+"}</span>
                        </button>
                        {openIndex === 1 && (
                        <div className="px-4 pb-4 text-gray-300">
                           Yes! Our team provides full support to help you build and launch your chatbot.
                        </div>
                        )}
                    </div>
                    <div className="border border-gray-700 rounded-lg overflow-hidden">
                        <button onClick={() => toggleFaq(2)} className="w-full text-left px-4 py-3 font-medium flex justify-between items-center hover:bg-gray-900 transition">
                            <span>3. What is 7-Day Money back gurantee?</span>
                            <span>{openIndex === 2 ? "-" : "+"}</span>
                        </button>
                        {openIndex === 2 && (
                        <div className="px-4 pb-4 text-gray-300">
                          If you are not satisfied within 7 days, you can request a full refund—no questions asked.
                        </div>
                        )}
                    </div>
                    <div className="border border-gray-700 rounded-lg overflow-hidden">
                        <button onClick={() => toggleFaq(3)} className="w-full text-left px-4 py-3 font-medium flex justify-between items-center hover:bg-gray-900 transition">
                            <span>4. Wil my number get blocked? Is this via Official WhatsApp API</span>
                            <span>{openIndex === 3 ? "-" : "+"}</span>
                        </button>
                        {openIndex === 3 && (
                        <div className="px-4 pb-4 text-gray-300">
                            We use the official WhatsApp Business API, which minimizes the risk of number bans.
                        </div>
                        )}
                    </div>
                    <div className="border border-gray-700 rounded-lg overflow-hidden">
                        <button onClick={() => toggleFaq(4)} className="w-full text-left px-4 py-3 font-medium flex justify-between items-center hover:bg-gray-900 transition">
                            <span>5. Can I send multiple messages in a conversation?</span>
                            <span>{openIndex === 4 ? "-" : "+"}</span>
                        </button>
                        {openIndex === 4 && (
                        <div className="px-4 pb-4 text-gray-300">
                           Yes, you can send multiple messages within a single conversation session.
                        </div>
                        )}
                    </div>
                </div>
            </div>

        </div>
    );
};
export default Faq;