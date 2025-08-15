import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { Button, TextInput, Chip, Text } from 'react-native-paper';
import { MockApi, Job } from '../services/mockApi';
import { useNavigation } from '@react-navigation/native';

const SKILLS = ['Angular','React','Node','Ionic','Java','Python','AWS','GCP','Azure'];

export default function JobFormScreen() {
  const [role, setRole] = useState('');
  const [skill, setSkill] = useState<string[]>([]);
  const [experienceLevel, setExperienceLevel] = useState('Mid');
  const [location, setLocation] = useState('');
  const [budget, setBudget] = useState('');
  const [noticePeriod, setNotice] = useState('');
  const [remark, setRemark] = useState('');
  const [saving, setSaving] = useState(false);
  const nav = useNavigation<any>();

  const toggleSkill = (s:string)=> setSkill(prev => prev.includes(s)? prev.filter(x=>x!==s): [...prev,s]);

  const submit = async ()=>{
    setSaving(true);
    try {
      await MockApi.createJob({ role, skill, experienceLevel, location, budget: budget?Number(budget):null, noticePeriod, remark });
      nav.navigate('Jobs');
    } catch(e){ alert(e); }
    setSaving(false);
  };

  return (
    <ScrollView contentContainerStyle={{padding:16}}>
      <TextInput label="Job Role" value={role} onChangeText={setRole} />
      <Text style={{marginTop:12, marginBottom:8}}>Skills</Text>
      <View style={{flexDirection:'row', flexWrap:'wrap', gap:6}}>
        {SKILLS.map(s=>(<Chip key={s} selected={skill.includes(s)} onPress={()=>toggleSkill(s)} style={{marginRight:6, marginBottom:6}}>{s}</Chip>))}
      </View>
      <TextInput label="Experience Level (Fresher/Junior/Mid/Senior/Lead)" value={experienceLevel} onChangeText={setExperienceLevel} style={{marginTop:12}} />
      <TextInput label="Location" value={location} onChangeText={setLocation} style={{marginTop:12}} />
      <TextInput label="Budget (Optional)" value={budget} onChangeText={setBudget} keyboardType="numeric" style={{marginTop:12}} />
      <TextInput label="Notice Period (Optional)" value={noticePeriod} onChangeText={setNotice} style={{marginTop:12}} />
      <TextInput label="Remark / JD" value={remark} onChangeText={setRemark} multiline style={{marginTop:12}} />
      <Button mode="contained" onPress={submit} loading={saving} disabled={saving} style={{marginTop:16}}>Create Job</Button>
    </ScrollView>
  );
}
