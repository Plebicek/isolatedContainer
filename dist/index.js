import { exec } from "node:child_process";
import { randomUUID } from "node:crypto";
import path from "node:path";
import { couldStartTrivia } from "typescript";
const TEACHER_FOLDER = "teacher-templates";
const STUDENT_FOLDER = "student-submissions";
// 1. Load from volume test with manifest and users upload
// 2. Run tests
async function main() {
    console.log(path.resolve(process.cwd(), TEACHER_FOLDER));
}
// 3. Request hook with finished results 
main().catch(err => console.error(err));
//# sourceMappingURL=index.js.map