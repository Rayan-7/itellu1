'use client';
import * as React from 'react';
import {
  Box,
  Button,
  MenuItem,
  Select,
  TextField,
  Typography,
  FormControl,
  InputLabel,
} from '@mui/material';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { DataGrid } from '@mui/x-data-grid';
import dayjs, { Dayjs } from 'dayjs';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import {useEffect,useState} from 'react'
import axios from 'axios';
type Student = {
  id: number;
  name: string;
  email: string;
};
type lessonInvite={
    id:number;
     teacher_id: number;
     student_id:number;
     status:number;
     scheduled_at: string;
}
const columns = [
  { field: 'id', headerName: 'ID', width: 70 },
  { field: 'teacherName', headerName: 'שם המורה', width: 130 },
  { field: 'studentName', headerName: 'שם הסטודנט', width: 130 },
  { field: 'scheduledAt', headerName: 'שעת ותאריך אימון', width: 180 },
  { field: 'status', headerName: 'סטטוס', width: 120 },
  { field: 'createdAt', headerName: 'נוצר בתאריך', width: 180 },
];
const LessonInvitesTable=()=> {
    
  const [students, setStudents] = useState<Student[]>([]);
  //Student data is likke teacher data
  //i have one teacher right now 
  const [teacher, setTeacher] = useState<Student|null>(null);
  const [studentId, setStudentId] = useState('');
  const [lessons,setLessons]=useState<lessonInvite[]>([]);
  const [isClient, setIsClient] = useState(false);
 const [scheduledAt, setScheduledAt] = useState<Dayjs | null>(null);
 //האד עובד מעלטבלה 
 const [rows, setRows] = useState<any[]>([]);

useEffect(() => {
      setIsClient(true);
      fetchStudentsData();
      fetchTeachersData();
      setScheduledAt(dayjs());
},[]);
useEffect(() => {
  if (students.length && teacher) {
    fetchLessonData();
  }
}, [students, teacher]);

const fetchLessonData=async ()=>{
  const teacherName = teacher?.name  // קבוע
  const res = await axios.get('http://localhost:3000/lessonInvites');
  const mapped=res.data?.map((lesson:any)=>{
    const student=students.find(s=>s.id===lesson.student_id);
    return{
      id: lesson.id,
      teacherName:teacherName,
      studentName: student?.name || 'לא ידוע',
      scheduledAt: dayjs(lesson.scheduled_at).format('DD/MM/YYYY HH:mm'),
      status: lesson.status === 0 ? 'ממתין' : lesson.status === 1 ? 'אושר' : 'נדחה',
      createdAt: dayjs(lesson.created_at).format('DD/MM/YYYY HH:mm'),
    }

  })||[]
    setLessons(res.data);
    setRows(mapped);
}

const fetchTeachersData=async ()=>{
  const res = await axios.get('http://localhost:3000/teachers');
    setTeacher(res.data[0]);
}

const fetchStudentsData=async ()=>{
    const res = await axios.get('http://localhost:3000/students');
    setStudents(res.data);
}   
if (!isClient) return null;

  const handleSend = async () => {
    const student = students.find((s) => s.id === parseInt(studentId));
    if (!student || !scheduledAt) return;

    const newInvite = {
      teacher_id: teacher?.id, //rayan אני אצטרך לקבל את שם המנהל עושה את עכשיו
      student_id: student?.id,
      scheduled_at: scheduledAt.format('YYYY-MM-DD HH:mm'),
      status: 0, // zero - pending
    };
    try {
    const res = await axios.post('http://localhost:3000/lessonInvites', newInvite);
    alert('הזמנה נשלחה בהצלחה!');
    fetchLessonData()
    setStudentId('');
    setScheduledAt(dayjs());
  
      } catch (error: any) {
  if (error.response?.status === 400) {
    alert(error.response.data.message || 'שגיאה בבקשה: ייתכן שכבר קיימת הזמנה כזו');
    } else {
    alert('שגיאה בלתי צפויה בשליחת ההזמנה');
   }
  }

  };

  return (
    
    <LocalizationProvider dateAdapter={AdapterDayjs}>
    <Box sx={{ p: 4 }}>
      <Typography variant="h5" mb={2}>ניהול הזמנות לשיעורים</Typography>

      {/* Form */}
      <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 3 }}>
        <FormControl sx={{ minWidth: 150 }}>
          <InputLabel id="student-label">בחר תלמיד</InputLabel>
          <Select
            labelId="student-label"
  value={studentId}
  label="בחר תלמיד"
  onChange={(e) => setStudentId(e.target.value)}
>
  {students.map((s) => (
    <MenuItem key={s.id} value={s.id}>
      {s.name}
    </MenuItem>
  ))}
          </Select>
        </FormControl>

        <DateTimePicker
          label="תאריך ושעה"
          value={scheduledAt}
          onChange={(newVal) => setScheduledAt(newVal)}
          slotProps={{
            textField: { size: 'small', sx: { width: 200 } },
          }}
        />

        <Button variant="contained" onClick={handleSend} disabled={!studentId || !scheduledAt}>
          שלח הזמנה
        </Button>
      </Box>

      {/* Table */}
      <div style={ { height: '400px', width: '100%' }}>
        <DataGrid
          rows={rows}
          columns={columns}
          pagination
          pageSizeOptions={[5, 10, 25]}
          initialState={{
            pagination: {
              paginationModel: { pageSize: 5, page: 0 },
            },
          }}
        />
      </div>
    
    </Box>
    
    </LocalizationProvider>
  );
}
export default LessonInvitesTable;