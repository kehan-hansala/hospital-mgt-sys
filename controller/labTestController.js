const LabTest = require('../model/LabTest');

//create lab test

exports.createLabTest = async (req, res) =>{
    try{
        const { patient, doctor, testName, assignedTechnician } = req.body;

        const labTest = await LabTest.create({
            patient,
            doctor,
            testName,
            assignedTechnician
        });

        res.status(201).json({
            message: "Lab test created successfully",
            labTest
        });


    }catch (e){
        res.status(500).json({message: error.message});
    }
};

//get single labTest

exports.getLabTest =async (req, res) =>{
    try {
        const labTest = await LabTest.findById(req.params.id)
            .populate('patient', 'firstName lastName patientId contact')
            .populate('doctor', 'name specialization')
            .populate('assignedTechnician', 'name');

        if (!labTest) return res.status(404).json({message:"lab test not found"});

        res.status(200).json(labTest);

    }catch (e){
        res.status(500).json({message: error.message});

    }
};

//get lab test By patient

exports.getPatientLabTests = async (req, res) => {
    try {
        const labTests = await LabTest.find({ patient: req.params.patientId })
            .populate('doctor', 'name')
            .populate('assignedTechnician', 'name');

        res.status(200).json(labTests);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

//update lab status

exports.updateLabTest = async (req, res) =>{
    try{

        const updates = req.body;
        updates.updateDate = Date.now();

        const labTest = await LabTest.findByIdAndUpdate(req.params.id, updates, {
            new:true

        }).populate('patient doctor assignedTechnician');

        if (!labTest) return res.status(404).json({ message: "lab test not found"});

        res.status(200).json({
            message: "labTest update successfully",
            labTest
        });

    }catch (e){

    }

};

//upload labTest Records

exports.uploadReport = async (req, res) =>{
    try{
        const { reportFile} = req. body;

        const labTest  = await LabTest.findByIdAndUpdate(
            req.params.id,
            {
                reportFile,
                status: 'completed',
                updatedDate: Date.now()
            },
            {new: true}
        ).populate("patient doctor");

        if (!labTest) return res.status(404).json({message: "lab test not found"});

        res.status(200).json({
            message: 'lab test upload successfully',
            labTest
        });

    }catch (e){
        res.status(500).json({message: error.message});

    }
};

//delete lab test

exports.deleteLabTest = async (req, res) => {
    try {
        const labTest = await LabTest.findByIdAndDelete(req.params.id);

        if (!labTest) return res.status(404).json({ message: "Lab test not found" });

        res.status(200).json({ message: "Lab test deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
