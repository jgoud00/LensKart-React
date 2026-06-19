import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';
import { useCheckoutStore } from '../../store/checkoutStore';

const schema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Valid phone number is required'),
  address: z.string().min(5, 'Address is required'),
  city: z.string().min(2, 'City is required'),
  postalCode: z.string().min(4, 'Valid postal code is required'),
});

const Step1Customer = () => {
  const { customerData, updateCustomerData, nextStep } = useCheckoutStore();

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(schema),
    defaultValues: customerData || {
      fullName: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      postalCode: '',
    }
  });

  useEffect(() => {
    if (customerData) reset(customerData);
  }, [customerData, reset]);

  const onSubmit = (data) => {
    updateCustomerData(data);
    nextStep();
  };

  const InputField = ({ label, name, type = 'text', placeholder }) => (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        {...register(name)}
        className={`w-full px-4 py-3 bg-gray-50 dark:bg-gray-800/50 border rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-transparent transition-all ${
          errors[name] 
            ? 'border-red-500 focus:ring-red-500/50' 
            : 'border-gray-200 dark:border-gray-700 focus:ring-blue-500/50'
        }`}
      />
      {errors[name] && (
        <span className="text-xs text-red-500 font-medium">{errors[name].message}</span>
      )}
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
    >
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Customer Information</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <InputField label="Full Name" name="fullName" placeholder="John Doe" />
          <InputField label="Email Address" name="email" type="email" placeholder="john@example.com" />
          <InputField label="Phone Number" name="phone" type="tel" placeholder="+1 (555) 000-0000" />
          <InputField label="Address" name="address" placeholder="123 Main St, Apt 4B" />
          <InputField label="City" name="city" placeholder="New York" />
          <InputField label="Postal Code" name="postalCode" placeholder="10001" />
        </div>

        <div className="pt-6 border-t border-gray-100 dark:border-gray-800 flex justify-end">
          <button 
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg shadow-blue-500/20 active:scale-95 cursor-pointer"
          >
            Continue to Prescription
          </button>
        </div>
      </form>
    </motion.div>
  );
};

export default Step1Customer;
