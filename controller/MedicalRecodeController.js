const MedicalRecord = require('../model/MedicalRecord');

//Create medical recode

exports.createMedicalRecorde = async (req, res) =>{
    try {
        const { patient, doctor, visitDate, diagnosis, testResults} = req.body;

        const medicalRecorde = await MedicalRecord.create({
            patient,
            doctor,
            visitDate: visitDate || Date.now(),
            diagnosis,
            testResults
        });

        res.status(201).json({
            message: "Medical recorde created successfully",
            medicalRecorde
        });

    }catch (e){
        res.status(500).json({message: error.message});
    }
};

//get all medical recode

exports.getMedicalRecords = async (res, req) =>{
    try{
        const medicalRecords = await MedicalRecord.find()
            .populate('patient', 'firstName lastName patientId')
            .populate('doctor', 'name specialization');

        res.status(200).json(medicalRecords);

    }catch (e){
        res.status(500).json({message: error.message});
    }
};

//get single medical records

exports.getMedicalRecord = async (req, res) => {
    try {
        const medicalRecord = await MedicalRecord.findById(req.params.id)
            .populate('patient', 'firstName lastName patientId contact gender dob')
            .populate('doctor', 'name specialization');

        if (!medicalRecord) return res.status(404).json({ message: "Medical record not found" });

        res.status(200).json(medicalRecord);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

//get medical record by patient

exports.getPatientMedicalRecords = async (req, res) => {
    try {
        const medicalRecords = await MedicalRecord.find({ patient: req.params.patientId })
            .populate('doctor', 'name specialization')
            .sort({ visitDate: -1 });

        res.status(200).json(medicalRecords);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

//get medical record by doctor

exports.getDoctorMedicalRecords = async (req, res) => {
    try {
        const medicalRecords = await MedicalRecord.find({ doctor: req.params.doctorId })
            .populate('patient', 'firstName lastName patientId')
            .sort({ visitDate: -1 });

        res.status(200).json(medicalRecords);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// update medical records

exports.updateMedicalRecorde = async (req, res) =>{
    try{
        const updates = req.body;

        const medicalRecord = await MedicalRecord.findByIdAndUpdate(req.params.id, updates, {
            new:true
        }).populate('patient doctor');

        if (!medicalRecord) return res.status(404).json({message: "Medical record not found"});

        res.status(200).json({
            message: " medical record update successfully",
            medicalRecord
        });

    }catch (e){
        res.status(500).json({message: error.message});

    }
}

// delete medical records

exports.deleteMedicalRecord = async (req, res) => {
    try {
        const medicalRecord = await MedicalRecord.findByIdAndDelete(req.params.id);

        if (!medicalRecord) return res.status(404).json({ message: "Medical record not found" });

        res.status(200).json({ message: "Medical record deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


