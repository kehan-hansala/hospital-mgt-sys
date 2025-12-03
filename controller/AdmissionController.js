const Admission = require("../model/Admission");
const {message} = require("jsonwebtoken/lib/JsonWebTokenError");

//create admission

exports.createAdmission = async (req, res) =>{
    try{
        const {patient, bedNumber,ward, admissionDate}  =  req.body;

        const admission = await admission.create({
            patient,
            bedNumber,
            ward,
            admissionDate: admissionDate || Date.now()
        });
         res.status(201).json({
             message: " patient admitted successfully",
             admission
         });

    }catch (e){
        res.status(500).json({message: message});

    }
};

//get all admission

exports.getAdmission = async (req, res) => {
    try {
        const admission = await Admission.find()
            .populate('patient', "firstName lastName patientId contact");

        res.status(200).json(admission);


    } catch (e) {
        res.status(500).json({message: error.message});

    }
};

//get single admission

exports.getAdmission = async (req, res) => {
    try {
        const admission = await Admission.find(req.params.id)
            .populate('patient', "firstName lastName patientId contact gender");

        if (!admission) return res.status(404).json({message: "Admission recode not found"});

        res.status(200).json(admission);


    } catch (e) {
        res.status(500).json({message: error.message});

    }
};

//get active admission

exports.getActiveAdmission = async (req, res) =>{
    try{
        const admissions = await Admission.find({dischargeDate: null})
            .populate('patient', 'firstName lastName patientId contact');

        res.status(200).json(admissions);
    }catch (e){
        res.status(500).json({message:error.message});

    }
};

//update admission

exports.updateAdmission = async (req, res) => {
    try {
        const updates = req.body;

        const admission = await Admission.findByIdAndUpdate(req.params.id, updates, {
            new: true
        }).populate('patient');

        if (!admission) return res.status(404).json({ message: "Admission record not found" });

        res.status(200).json({
            message: "Admission updated successfully",
            admission
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

//Discharge patient

exports.dischargePatient = async (res, req) =>{
    try{
        const {dischargeDate} = req.body;

        const admission = await Admission.findByIdAndUpdate(
            req.params.id,
            {dischargeDate: dischargeDate || Date.now()},
            {new: true}
        ).populate('patient');

        if (!admission) return res.status(404).json({message: "Admission Not Found"});

        res.status(200).json({
            message: "Patient Discharge Successfully",
            admission
        });

    }catch (e){
        res.status(500).json({ message: error.message });

    }
}

// add progress note

exports.addProgressNote = async (req, res) => {
    try {
        const { note } = req.body;

        const admission = await Admission.findById(req.params.id);
        if (!admission) return res.status(404).json({ message: "Admission record not found" });

        admission.progressNotes.push({
            note,
            date: Date.now()
        });

        await admission.save();

        res.status(200).json({
            message: "Progress note added successfully",
            admission
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// delete admission

exports.deleteAdmission = async (req, res) =>{
    try{

        const admission = await Admission.findByIdAndDelete(req.params,id);

        if (!admission) return res.status(404).json({message: "Admission Not Found"});

        res.status(200).json({message: "Admission delete successfully"});


    }catch (e){
        res.status(500).json({message: error.message});

    }
};

