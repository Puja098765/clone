const Query =() => {
    return (
        <div id="Offer">
            <div className="bg-black text-white px-4 py-12">
                <div className="max-w-2xl mx-auto text-center mb-10" id="contactform">
                    <h2 className="text-4xl font-bold mb-3">Still got queries? Request Callback!</h2>
                    <p className="text-gray-400 text-lg">Our team will help you understand better about the product and offerings</p>
                </div>
                <form className="max-w-2xl mx-auto grid grid-cols-1 gap-6">
                    <input placeholder="Name *" required className="bg-[#111] text-white p-3 rounded border border-gray-700" type="text" />
                    <input placeholder="Email *" required className="bg-[#111] text-white p-3 rounded border border-gray-700" type="email" />
                    <input placeholder="Mobile Number *" required className="bg-[#111] text-white p-3 rounded border border-gray-700" type="number" value="mobileno"/>
                    <input placeholder="Website (Optional) *" required className="bg-[#111] text-white p-3 rounded border border-gray-700" type="text" />
                    <select name="employee" required className="bg-[#111] text-white p-3 rounded border border-gray-700" >
                        <option value disabled >Select number of employees</option>
                        <option value="1-10">1 - 10 Employees</option>
                        <option value="11-50">11 - 50 Employees</option>
                        <option value="51-200">51 - 200 Employees</option>
                        <option value="200+">200+ Employees</option>
                    </select>
                    <textarea rows="4" name="requirements" placeholder="Please specify your requirements" className="bg-[#111] text-white p-3 rounded border border-gray-700" ></textarea>
                    <button type="submit" className="bg-green-500 hover:bg-green-400 text-black font-bold py-3 px-6 rounded-lg transition transform  hover:scale-105 duration-300">Submit</button>
                </form>
            </div>

        </div>
    );
};
export default Query;