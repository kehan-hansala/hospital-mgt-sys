const Appointment = require("../model/Appointment");
const {message} = require("jsonwebtoken/lib/JsonWebTokenError");
const {populate} = require("dotenv");

exports.createAppointment = async (req, res) =>{
    try {
        const { patient, doctor,date, time, type, notes} = req.body;

        const appointment = await Appointment.create({

            patient,
            doctor,
            date,
            time,
            type,
            notes
        });

        res.status(201).json({
            message: "Appointment create successfully",
            appointment
        });

    }catch (e){
        res.status(500).json({message: error.message})

    }
};

exports.getAppointments = async (req, res) => {
    try{
        const appointments = await Appointment.find()
            .populate('patient', 'firstName lastName patientId contact')
            .populate('doctor', 'name specialization');

        res.status(200).json(appointments);

    }catch (e){
        res.status(500).json({message: error.message});

    }
};

//get single appointment

exports.getAppointment = async (req, res) => {
    try{
        const appointment = await Appointment.find(req.params.id)
            .populate('patient', 'firstName lastName patientId contact')
            .populate('doctor', 'name specialization');

        if (!appointment) return res.status(404).json({message: "Appointment Not Found"})

        res.status(200).json(appointment);

    }catch (e){
        res.status(500).json({message: error.message});

    }
};

//get appointment by patient

exports.getPatientAppointments = async (req, res) => {
    try{
        const appointments = await Appointment.find({patient: req.params.patientid})
            .populate('doctor', 'name specialization');
        res.status(200).json(appointments);

    }catch (e){
        res.status(500).json({message:error.message});

    }
};

// get appointment by doctor

exports.getDoctorAppointment = async (req, res) =>{
    try{
        const appointments = await Appointment.find({doctor:req.params.doctorId })
            .populate('patient', ' firstName lastname patientId contact');

        res.status(200).json(appointments);

    }catch (e){
        res.status(500).json({message: error.message});


    }
};

//update appointment status

exports.updateStatus = async (req, res) =>{
    try{
        const { status } = req.body;

        const appointment = await Appointment.findByIdAndUpdate(
            req.params.id,
            {status},
            {new:true}
        ).populate('patient doctor');

        if (!appointment) return res.status(404).json({message: "Appointment Not Found"});

        res.status(200).json({
            message: "Appointment status update successfully",
            appointment
        })

    }catch (e){
        res.status(500).json({message: error.message})

    }
};
 //delete Appointment

exports.deleteAppointment = async (req, res) =>{
    try{

        const appointment = await Appointment.findByIdAndDelete(req.params.id);
        if (!appointment) return res.status(404).json({message: "Appointment Not Found"});

        res.status(200).json({message: "Appointment Delete Successfully"});

    }catch (e){
        res.status(500).json({message: error.message});
    }

};


