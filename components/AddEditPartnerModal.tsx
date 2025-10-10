import React, { useState } from 'react';
import type { Partner } from '../types';
import SearchableDropdown from './SearchableDropdown';
import { indianDistricts } from '../data/indianDistricts';

interface AddEditPartnerModalProps {
    onClose: () => void;
    onSave: (partnerData: Omit<Partner, 'id' | 'role' | 'earnings'>) => void;
    partner: Partner | null;
}

const AddEditPartnerModal: React.FC<AddEditPartnerModalProps> = ({ onClose, onSave, partner }) => {
    const [formData, setFormData] = useState({
        name: partner?.name || '',
        email: partner?.email || '',
        mobile: partner?.mobile || '',
        affiliateId: partner?.affiliateId || `REF_PARTNER_${Date.now().toString().slice(-4)}`,
        commissionPercentage: partner?.commissionPercentage || 10,
        password: partner?.password || 'password',
        partnerType: partner?.partnerType || ('Individual' as 'Individual' | 'Firm'),
        firmName: partner?.firmName || '',
        city: partner?.city || '',
        address: partner?.address || '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: name === 'commissionPercentage' ? parseInt(value) || 0 : value }));
    };

    const handleTypeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = e.target;
        setFormData(prev => ({
            ...prev,
            partnerType: value as 'Individual' | 'Firm',
            // Clear firm name if switching back to individual
            firmName: value === 'Individual' ? '' : prev.firmName
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name.trim() || !formData.email.trim() || !formData.affiliateId.trim() || !formData.city.trim()) {
            alert('Please fill in all required fields.');
            return;
        }
         if (formData.mobile && !/^\d{10}$/.test(formData.mobile)) {
            alert('Please enter a valid 10-digit mobile number.');
            return;
        }
        if (formData.partnerType === 'Firm' && !formData.firmName.trim()) {
            alert('Firm name is required for partners of type "Firm".');
            return;
        }
        onSave(formData);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-lg relative max-h-[90vh] overflow-y-auto">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800" aria-label="Close modal">
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
                <h2 className="text-2xl font-bold text-brand-navy mb-4">{partner ? 'Edit Partner' : 'Add Partner'}</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Partner Type</label>
                        <div className="mt-2 flex items-center space-x-6">
                            <div className="flex items-center">
                                <input id="type-individual" name="partnerType" type="radio" value="Individual" checked={formData.partnerType === 'Individual'} onChange={handleTypeChange} className="focus:ring-brand-purple h-4 w-4 text-brand-purple border-gray-300" />
                                <label htmlFor="type-individual" className="ml-2 block text-sm text-gray-900">Individual</label>
                            </div>
                            <div className="flex items-center">
                                <input id="type-firm" name="partnerType" type="radio" value="Firm" checked={formData.partnerType === 'Firm'} onChange={handleTypeChange} className="focus:ring-brand-purple h-4 w-4 text-brand-purple border-gray-300" />
                                <label htmlFor="type-firm" className="ml-2 block text-sm text-gray-900">Firm</label>
                            </div>
                        </div>
                    </div>

                    {formData.partnerType === 'Firm' && (
                         <div>
                            <label htmlFor="firmName" className="block text-sm font-medium text-gray-700">Firm Name</label>
                            <input type="text" name="firmName" id="firmName" value={formData.firmName} onChange={handleChange} className="mt-1 input-style" required />
                        </div>
                    )}
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700">{formData.partnerType === 'Firm' ? 'Contact Person Name' : 'Full Name'}</label>
                            <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} className="mt-1 input-style" required />
                        </div>
                        <div>
                            <label htmlFor="mobile" className="block text-sm font-medium text-gray-700">Mobile Number</label>
                            <input type="tel" name="mobile" id="mobile" value={formData.mobile} onChange={handleChange} className="mt-1 input-style" />
                        </div>
                    </div>
                     <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                        <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} className="mt-1 input-style" required />
                    </div>
                     <div>
                        <label htmlFor="city" className="block text-sm font-medium text-gray-700">City</label>
                        <SearchableDropdown
                            id="city"
                            options={indianDistricts}
                            value={formData.city}
                            onChange={(value) => setFormData(prev => ({ ...prev, city: value }))}
                            required={true}
                        />
                    </div>
                     <div>
                        <label htmlFor="address" className="block text-sm font-medium text-gray-700">Address</label>
                        <textarea name="address" id="address" value={formData.address} onChange={handleChange} rows={3} className="mt-1 input-style" />
                    </div>
                     <div>
                        <label htmlFor="affiliateId" className="block text-sm font-medium text-gray-700">Affiliate ID</label>
                        <input type="text" name="affiliateId" id="affiliateId" value={formData.affiliateId} onChange={handleChange} className="mt-1 input-style" required />
                    </div>
                    <div>
                        <label htmlFor="commissionPercentage" className="block text-sm font-medium text-gray-700">Commission %</label>
                        <input type="number" name="commissionPercentage" id="commissionPercentage" value={formData.commissionPercentage} onChange={handleChange} className="mt-1 input-style" min="0" max="100" required />
                    </div>
                    <div className="pt-4 flex justify-end gap-2">
                        <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300 font-semibold">Cancel</button>
                        <button type="submit" className="px-6 py-2 bg-brand-navy text-white font-semibold rounded-md shadow-md hover:bg-opacity-90">
                            Save
                        </button>
                    </div>
                </form>
            </div>
             <style>{`.input-style { display: block; width: 100%; padding: 0.5rem 0.75rem; border: 1px solid #D1D5DB; border-radius: 0.375rem; box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05); outline: none; } .input-style:focus { ring: 1px; ring-color: #805AD5; border-color: #805AD5; }`}</style>
        </div>
    );
};

export default AddEditPartnerModal;