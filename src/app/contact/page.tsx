'use client';


import React, { useState } from "react";


export default function ContactPage() {
const [form, setForm] = useState({ name: "", email: "", message: "" });


const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
setForm({ ...form, [e.target.name]: e.target.value });
};


const handleSubmit = (e: React.FormEvent) => {
e.preventDefault();
alert("Message submitted! Thank you, " + form.name);
setForm({ name: "", email: "", message: "" });
};


return (
<div className="max-w-4xl mx-auto py-10 px-4">
<h1 className="text-2xl font-bold mb-6">Contact Us</h1>
<form onSubmit={handleSubmit} className="space-y-4">
<input
type="text"
name="name"
value={form.name}
onChange={handleChange}
placeholder="Your Name"
className="w-full border rounded p-2"
required
/>
<input
type="email"
name="email"
value={form.email}
onChange={handleChange}
placeholder="Your Email"
className="w-full border rounded p-2"
required
/>
<textarea
name="message"
value={form.message}
onChange={handleChange}
placeholder="Your Message"
rows={4}
className="w-full border rounded p-2"
required
></textarea>
<button
type="submit"
className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
>
Send Message
</button>
</form>
</div>
);
}