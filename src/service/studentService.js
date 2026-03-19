import * as repo from '../repository/studentRepository.js';

export const addStudent = async ({id, name, password}) => {
    if (await repo.findStudentById(id)) {
        return false;
    }
    await repo.createStudent({_id: id, name, password});
    return true;
}

export const findStudent = async (id) => {
    const student = await repo.findStudentById(id);
    if (!student) return null;
    return {
        id: student._id,
        name: student.name,
        scores: student.scores
    };
}

export const deleteStudent = async (id) => {
    const student = await repo.deleteStudentById(id);
    if (!student) return null;
    return {
        id: student._id,
        name: student.name,
        scores: student.scores
    };
}

export const updateStudent = async (id, data) => {
    const exists = await repo.findStudentById(id);
    if (!exists) return null;

    await repo.updateStudent(id, data);
    const updated = await repo.findStudentById(id);

    return {
        id: updated._id,
        name: updated.name,
        scores: updated.scores
    };
}

export const addScore = async (id, exam, score) => {
    const exists = await repo.findStudentById(id);
    if (!exists) return false;

    await repo.updateStudentScore(id, exam, score);
    return true;
}

export const findByName = async (name) => {
    const students = await repo.findStudentsByName(name);

    return students.map(student => ({
        id: student._id,
        name: student.name,
        scores: student.scores
    }));
}

export const countByNames = async (names) => {
    return repo.countStudentsByName(names);
}

export const findByMinScore = async (exam, minScore) => {
    const students = await repo.findStudentsMinScore(exam, minScore);

    return students.map(student => ({
        id: student._id,
        name: student.name,
        scores: student.scores
    }));
}