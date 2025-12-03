const Patient = require("../model/Patient");
const crypto = require('crypto');

//generate unique patient ID

const generatePatientId = () =>{
    return "PT" + crypto.randomBytes(4).toString('hex').toUpperCase();
};

//create patient

exports.createPatient = async (req, res) =>{
    try{
        const { firstName, lastName, gender, dob, contact, address, medicalHistory } = req.body;

        const patientId = generatePatientId();

        const patient = await Patient.create({
            patientId,
            firstName,
            lastName,
            gender,
            dob,
            contact,
            address,
            medicalHistory
        });

        res.status(201).json({
            message: "Patient registered successfully",
            patient
        });


    }catch (e){
        res.status(500).json({message: error.message});


    }
};

//get all patient

exports.getPatient = async (req, res) =>{
    try{
        const patients = await Patient.find();
        res.status(200).json(patients);

    }catch (e){
        res.status(500).json({message: error.message});

    }
};

// get single patient

exports.getPatient = async (req, res) => {
    try {
        const patient = await Patient.findById(req.params.id);
        if (!patient) return res.status(404).json({ message: "Patient not found" });

        res.status(200).json(patient);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// search patient by patientId

exports.searchPatientId = async (req, res) =>{
    try{
        const patient = await Patient.findOne({patientId: req.params.patientId});
        if (!patient) return res.status(404).json({message: "Patient not found"});

        res.status(200).json(patient);
    }catch (e){

        res.status(500).json({message: error.message});

    }
};

//updatePatient

exports.updatePatient = async (req, res) => {
    try {
        const updates = req.body;

        const patient = await Patient.findByIdAndUpdate(req.params.id, updates, {
            new: true
        });

        if (!patient) return res.status(404).json({ message: "Patient not found" });

        res.status(200).json({
            message: "Patient updated successfully",
            patient
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

//add document to patient

exports.addDocument = async (req, res) =>{
    try{
        const {fileName, fileUrl} = req.body;

        const patient = await Patient.findById(req.params.id);
        if (!patient) return res.status(404).json({message: " patient not found"});

        patient.documents.push({
            fileName,
            fileUrl,
            uploadedDate: new Date()

        });

        await patient.save();

        res.status(200).json({
            message: " Document added successfully",
            patient
        });

    }catch (e){
        res.status(500).json({message: error.message});

    }
};

//delete patient

exports.deletePatient = async (req, res) => {
    try {
        const patient = await Patient.findByIdAndDelete(req.params.id);

        if (!patient) return res.status(404).json({ message: "Patient not found" });

        res.status(200).json({ message: "Patient deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};




