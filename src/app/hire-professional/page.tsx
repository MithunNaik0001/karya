'use client';
import { useState } from 'react';
import { db } from '@/lib/firebase';
import { collection, addDoc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

export default function HireProfessionalPage() {
    const [formData, setFormData] = useState({
        job: '',
        numberOfJobs: '',
        minIncome: '',
        maxIncome: '',
        shift: 'any',
        jobType: 'field',
        city: '',
        locality: ''
    });

    const handleChange = (key, value) => {
        setFormData(prev => ({ ...prev, [key]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await addDoc(collection(db, 'hire_requests'), formData);
            alert('Job details saved successfully!');
            setFormData({
                job: '',
                numberOfJobs: '',
                minIncome: '',
                maxIncome: '',
                shift: 'any',
                jobType: 'field',
                city: '',
                locality: ''
            });
        } catch (error) {
            console.error('Error adding document:', error);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4 sm:p-6 md:p-8">
            <Card className="w-full max-w-2xl">
                <CardHeader>
                    <CardTitle className="text-2xl">About Job</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="grid gap-6">
                        {/* Job Selection */}
                        <div className="grid gap-2">
                            <Label htmlFor="search-job">Search job</Label>
                            <Select onValueChange={(v) => handleChange('job', v)}>
                                <SelectTrigger id="search-job">
                                    <SelectValue placeholder="Select a job" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="plumber">Plumber</SelectItem>
                                    <SelectItem value="electrician">Electrician</SelectItem>
                                    <SelectItem value="carpenter">Carpenter</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Number of Jobs */}
                        <div className="grid gap-2">
                            <Label htmlFor="number-of-jobs">Number of jobs</Label>
                            <Input
                                id="number-of-jobs"
                                type="number"
                                placeholder="Enter number of jobs"
                                value={formData.numberOfJobs}
                                onChange={(e) => handleChange('numberOfJobs', e.target.value)}
                            />
                        </div>

                        {/* Monthly Income */}
                        <div className="grid gap-2">
                            <Label>Monthly income</Label>
                            <div className="flex gap-4">
                                <Input
                                    type="number"
                                    placeholder="Min"
                                    value={formData.minIncome}
                                    onChange={(e) => handleChange('minIncome', e.target.value)}
                                />
                                <Input
                                    type="number"
                                    placeholder="Max"
                                    value={formData.maxIncome}
                                    onChange={(e) => handleChange('maxIncome', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Shift Selection */}
                        <div className="grid gap-2">
                            <Label>Job Shift</Label>
                            <RadioGroup
                                value={formData.shift}
                                onValueChange={(v) => handleChange('shift', v)}
                                className="flex gap-4"
                            >
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="day" id="day" />
                                    <Label htmlFor="day">Day</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="night" id="night" />
                                    <Label htmlFor="night">Night</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="any" id="any" />
                                    <Label htmlFor="any">Any</Label>
                                </div>
                            </RadioGroup>
                        </div>

                        {/* Job Type */}
                        <div className="grid gap-2">
                            <Label>Job Type</Label>
                            <RadioGroup
                                value={formData.jobType}
                                onValueChange={(v) => handleChange('jobType', v)}
                                className="flex gap-4"
                            >
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="field" id="field" />
                                    <Label htmlFor="field">Field</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="industry" id="industry" />
                                    <Label htmlFor="industry">Industry</Label>
                                </div>
                            </RadioGroup>
                        </div>

                        {/* Submit Button */}
                        <Button type="submit" className="w-full">Submit</Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
