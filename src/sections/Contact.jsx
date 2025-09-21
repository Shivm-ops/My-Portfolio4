import React, {useRef, useState} from 'react'
import emailjs from "@emailjs/browser";

const Contact = () => {

    const formRef = useRef()

    const [loading, setLoading] = useState(false)
    const[form, setForm] = useState({
        name: '',
        email: '',
        message: ''
    })

    const handleChange = ({target:{name,value}}) => {
        setForm({...form, [name]:value})
    }

    //service_bajd0gh

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);

        try{
            await emailjs.send(
                'service_bajd0gh',
                'template_57976jm',
                {
                    from_name: form.name,
                    to_name: 'Rushikesh',
                    from_email: form.email,
                    to_email: 'rushikeshpawar1814@gmail.com',
                    message: form.message
                },'x3GCZlcQ_E7cAzTxT')

            setLoading(false);

            alert('Your message has been sent.')
            setForm({
                name: '',
                email: '',
                message: ''
            });
        }catch(error){
            setLoading(false);
            console.log(error)
            alert('Something went wrong.')
        }

    }
    return (
        <section id="contact">
            <div className="c-space my-20">
                {/*<h3 className="head-text">Contact Me</h3>*/}
                <div className="relative min-h-screen flex items-center justify-center flex-col">
                    <img src="/assets/terminal.png" alt="terminal background" className="absolute inset-0 min-h-screen"/>
                    <div className="contact-container">
                        <h3 className="head-text mt-5">Let's talk</h3>
                        <p className="text-lg text-white-600 mt-3">
                            Whether you’re looking to build a new website, improve your existing platform, or bring a unique project to
                            life, I’m here to help.
                        </p>
                        <form ref={formRef} onSubmit={handleSubmit} className="mt-12 flex flex-col space-y-7">
                            <label className="space-y-3">
                                <span className="field-label">Full Name</span>
                                <input
                                    type="text"
                                    name="name"
                                    value={form.name}
                                    onChange={handleChange}
                                    required
                                    className="field-input"
                                    placeholder="ex., John Doe"
                                />
                            </label>
                            <label className="space-y-3">
                                <span className="field-label">Email Address</span>
                                <input
                                    type="email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    required
                                    className="field-input"
                                    placeholder="ex., johndoe@gmail.com"
                                />
                            </label>
                            <label className="space-y-3">
                                <span className="field-label">Your Message</span>
                                <textarea
                                    name="message"
                                    value={form.message}
                                    onChange={handleChange}
                                    required
                                    rows={5}
                                    className="field-input"
                                    placeholder="Share your thoughts or inquiries..."
                                />
                            </label>
                            <button type="submit" className="field-btn" disabled={loading}>
                                {loading ? 'Sending': 'Send Message'}
                                <img src="/assets/arrow-up.png" alt="arrow-up" className="field-btn_arrow"/>
                            </button>
                        </form>
                    </div>
                </div>

            </div>
        </section>
    )
}
export default Contact
