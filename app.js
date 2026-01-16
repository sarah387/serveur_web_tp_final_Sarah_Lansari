const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/educonnect_db')
    .then(() => console.log("Connecté a Educonnect MongoDB"))
    .catch(err => console.error(err));



    const   TrainersSchema = new mongoose.Schema({
    nom: { type: String, required: true },
    specialite: { type: String, required: true },
    email: { type: String, unique: true }
});
const Formateur = mongoose.model('Trainers', TrainersSchema);

// reference vers formateur 
const CourseSchema = new mongoose.Schema({
    titre: { type: String, required: true },
    duree: { type: Number, required: true },
    formateur: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' }
});
const Courses = mongoose.model('Courses', CoursesSchema);


const studentSchema = new mongoose.Schema({
    nom: { type: String, required: true },
    classe: { type: String, required: true },
    email: { type: String, unique: true }
});
const Student = mongoose.model('Student', studentSchema);


const gradeSchema = new mongoose.Schema({
valeur: { type: Number, min:0, max:20, required: true },
etudiant: { type: mongoose.Schema.Types.ObjectId, ref: 'Student' },
cours: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' }
});


// routes Courses
app.get('/api/courses', async (req, res) => {
const list = await Course.find().populate('formateur');
res.json(list);
});



app.post('/api/courses', async (req, res) => {
    try {
        const course = new Course(req.body);
        await course.save();
        res.status(201).json(course);
    } catch (err) { res.status(400).json({ error: "Email déjà utilisé" }); }
});


// routes Gestin des notes 

app.get('/api/grades/student/:id', async (req, res) => {
    const grades = await Grade.find({ student: req.params.id })
        .populate('student', 'nom') // Infos de l'élève
        .populate({
            path: 'course',
            populate: { path: 'trainer' } // Infos du prof du cours
        });
    res.json(grades);
});





// statistiques

app.get('api/stats/course/:courseId', async (req, res) => {
    try {
        const total = await Course.countDocuments();
        const indisponibles = await Book.countDocuments({ disponible: false });
        res.json({
            total_courses: total,
            courses_empruntes: indisponibles
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// logique métier 

//validation des notes 





// suppression sécurise 




