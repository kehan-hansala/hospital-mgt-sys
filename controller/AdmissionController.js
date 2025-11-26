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
