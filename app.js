import React, { useState } from 'https://esm.sh/react@18.2.0';
import ReactDOM from 'https://esm.sh/react-dom@18.2.0/client';
import { Send } from 'https://esm.sh/lucide-react@0.263.1';

function DuchasContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setSubmitStatus('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    const subject = encodeURIComponent(formData.subject);
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone || 'Not provided'}\n\n` +
      `Message:\n${formData.message}`
    );
    
    const mailtoLink = `mailto:support@duchastech.com?subject=${subject}&body=${body}`;
    window.location.href = mailtoLink;
    
    setSubmitStatus('success');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
    setIsSubmitting(false);
  };

  return React.createElement('div', { className: 'min-h-screen bg-gray-50 py-12 px-4' },
    React.createElement('div', { className: 'max-w-3xl mx-auto' },
      React.createElement('div', { className: 'bg-white rounded-lg shadow-sm p-8 mb-8' },
        React.createElement('div', { className: 'flex items-center gap-4 mb-4' },
          React.createElement('div', { className: 'bg-blue-600 rounded-xl p-3 shadow-md' },
            React.createElement(Send, { className: 'w-8 h-8 text-white' })
          ),
          React.createElement('div', null,
            React.createElement('h1', { className: 'text-3xl font-bold text-blue-600' }, 'Duchas Technologies'),
            React.createElement('p', { className: 'text-gray-600' }, 'Get in Touch with Our Team')
          )
        )
      ),
      React.createElement('div', { className: 'bg-white rounded-lg shadow-sm p-8' },
        React.createElement('h2', { className: 'text-2xl font-bold text-center text-gray-800 mb-2' }, 'Contact Us'),
        React.createElement('p', { className: 'text-center text-gray-600 mb-8' }, "Have a question or feedback? We'll reply within 24 hours."),
        React.createElement('div', { className: 'space-y-6' },
          React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 gap-6' },
            React.createElement('div', null,
              React.createElement('label', { htmlFor: 'name', className: 'block text-sm font-medium text-gray-700 mb-2' },
                'Name ',
                React.createElement('span', { className: 'text-red-500' }, '*')
              ),
              React.createElement('input', {
                type: 'text',
                id: 'name',
                name: 'name',
                value: formData.name,
                onChange: handleChange,
                className: 'w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition'
              })
            ),
            React.createElement('div', null,
              React.createElement('label', { htmlFor: 'email', className: 'block text-sm font-medium text-gray-700 mb-2' },
                'Email ',
                React.createElement('span', { className: 'text-red-500' }, '*')
              ),
              React.createElement('input', {
                type: 'email',
                id: 'email',
                name: 'email',
                value: formData.email,
                onChange: handleChange,
                className: 'w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition'
              })
            )
          ),
          React.createElement('div', null,
            React.createElement('label', { htmlFor: 'phone', className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Phone'),
            React.createElement('input', {
              type: 'tel',
              id: 'phone',
              name: 'phone',
              value: formData.phone,
              onChange: handleChange,
              className: 'w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition'
            })
          ),
          React.createElement('div', null,
            React.createElement('label', { htmlFor: 'subject', className: 'block text-sm font-medium text-gray-700 mb-2' },
              'Subject ',
              React.createElement('span', { className: 'text-red-500' }, '*')
            ),
            React.createElement('input', {
              type: 'text',
              id: 'subject',
              name: 'subject',
              value: formData.subject,
              onChange: handleChange,
              className: 'w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition'
            })
          ),
          React.createElement('div', null,
            React.createElement('label', { htmlFor: 'message', className: 'block text-sm font-medium text-gray-700 mb-2' },
              'Message ',
              React.createElement('span', { className: 'text-red-500' }, '*')
            ),
            React.createElement('textarea', {
              id: 'message',
              name: 'message',
              rows: '6',
              value: formData.message,
              onChange: handleChange,
              className: 'w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none'
            })
          ),
          React.createElement('div', null,
            React.createElement('button', {
              onClick: handleSubmit,
              disabled: isSubmitting,
              className: 'bg-blue-600 text-white font-medium px-6 py-3 rounded-md hover:bg-blue-700 transition disabled:bg-blue-400 disabled:cursor-not-allowed'
            }, isSubmitting ? 'Submitting...' : 'Submit')
          ),
          submitStatus === 'success' && React.createElement('div', { className: 'p-4 bg-green-50 border border-green-200 rounded-md text-green-700' },
            "Your email client should open shortly. If not, please email us directly at support@duchastech.com"
          ),
          submitStatus && submitStatus !== 'success' && React.createElement('div', { className: 'p-4 bg-red-50 border border-red-200 rounded-md text-red-700' },
            submitStatus
          ),
          React.createElement('div', { className: 'text-center text-sm text-gray-600' },
            'We respect your privacy — ',
            React.createElement('span', { className: 'font-medium' }, 'support@duchastech.com')
          )
        )
      )
    )
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(DuchasContactForm));