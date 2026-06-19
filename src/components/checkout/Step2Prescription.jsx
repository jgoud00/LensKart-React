import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';
import { useCheckoutStore } from '../../store/checkoutStore';

const powerRegex = /^[+-]?\d+(\.\d{1,2})?$/;

const schema = z.object({
  lensType: z.enum(['Single Vision', 'Bifocal', 'Progressive'], {
    errorMap: () => ({ message: 'Please select a lens type' })
  }),
  leftSph: z.string().regex(powerRegex, 'Must be a valid number (e.g. -1.25)'),
  leftCyl: z.string().regex(powerRegex, 'Must be a valid number').optional().or(z.literal('')),
  rightSph: z.string().regex(powerRegex, 'Must be a valid number'),
  rightCyl: z.string().regex(powerRegex, 'Must be a valid number').optional().or(z.literal('')),
});

const Step2Prescription = () => {
  const { prescriptionData, updatePrescriptionData, nextStep, prevStep } = useCheckoutStore();

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(schema),
    defaultValues: prescriptionData || {
      lensType: 'Single Vision',
      leftSph: '',
      leftCyl: '',
      rightSph: '',
      rightCyl: '',
    }
  });

  useEffect(() => {
    if (prescriptionData) reset(prescriptionData);
  }, [prescriptionData, reset]);

  const onSubmit = (data) => {
    updatePrescriptionData(data);
    nextStep();
  };

  const PowerInput = ({ label, name, placeholder }) => (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>
      <input
        type="text"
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
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Prescription Details</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        
        {/* Lens Type */}
        <div className="flex flex-col gap-3">
          <label className="text-sm font-bold tracking-wider text-gray-900 dark:text-white uppercase">Lens Type</label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {['Single Vision', 'Bifocal', 'Progressive'].map((type) => (
              <label key={type} className="relative flex cursor-pointer">
                <input 
                  type="radio" 
                  value={type} 
                  {...register('lensType')}
                  className="peer sr-only" 
                />
                <div className="w-full text-center px-4 py-3 border-2 border-gray-200 dark:border-gray-700 rounded-xl text-gray-600 dark:text-gray-400 peer-checked:border-blue-600 peer-checked:text-blue-600 dark:peer-checked:border-blue-500 dark:peer-checked:text-blue-400 font-medium transition-all hover:bg-gray-50 dark:hover:bg-gray-800">
                  {type}
                </div>
              </label>
            ))}
          </div>
          {errors.lensType && <span className="text-xs text-red-500 font-medium">{errors.lensType.message}</span>}
        </div>

        {/* Eye Powers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left Eye */}
          <div className="p-6 bg-gray-50 dark:bg-gray-800/30 rounded-2xl border border-gray-100 dark:border-gray-700">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Left Eye (OS)</h3>
            <div className="space-y-4">
              <PowerInput label="Sphere (SPH) *" name="leftSph" placeholder="-1.25" />
              <PowerInput label="Cylinder (CYL)" name="leftCyl" placeholder="-0.50 (Optional)" />
            </div>
          </div>
          
          {/* Right Eye */}
          <div className="p-6 bg-gray-50 dark:bg-gray-800/30 rounded-2xl border border-gray-100 dark:border-gray-700">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Right Eye (OD)</h3>
            <div className="space-y-4">
              <PowerInput label="Sphere (SPH) *" name="rightSph" placeholder="-1.50" />
              <PowerInput label="Cylinder (CYL)" name="rightCyl" placeholder="-0.75 (Optional)" />
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-gray-100 dark:border-gray-800 flex justify-between">
          <button 
            type="button"
            onClick={prevStep}
            className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white font-bold py-3 px-6 rounded-xl transition-colors cursor-pointer"
          >
            Back
          </button>
          <button 
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg shadow-blue-500/20 active:scale-95 cursor-pointer"
          >
            Continue to Shipping
          </button>
        </div>
      </form>
    </motion.div>
  );
};

export default Step2Prescription;
