import React, { useEffect, useState } from 'react';
import { View, FlatList } from 'react-native';
import { Button, TextInput, Card, Menu } from 'react-native-paper';
import { Candidate, MockApi } from '../services/mockApi';
import { useRoute } from '@react-navigation/native';

export default function CandidatesScreen() {
  const route = useRoute<any>();
  const jobId = route.params.jobId as string;
  const [filters, setFilters] = useState<any>({});
  const [data, setData] = useState<Candidate[]>([]);
  const [menuVisible, setMenuVisible] = useState<string|null>(null);

  const load = async ()=>{
    const res = await MockApi.listCandidates(jobId, filters);
    setData(res);
  };

  useEffect(()=>{ load(); }, []);

  const changeStatus = async (c: Candidate, status: string)=>{
    await MockApi.updateCandidateStatus(c.id, status);
    load();
    setMenuVisible(null);
  };

  return (
    <View style={{flex:1, padding:12}}>
      <View style={{flexDirection:'row', gap:8}}>
        <TextInput style={{flex:1}} label="Status" value={filters.status||''} onChangeText={(t)=>setFilters({...filters, status:t})} />
        <TextInput style={{flex:1}} label="Skill" value={filters.skill||''} onChangeText={(t)=>setFilters({...filters, skill:t})} />
      </View>
      <View style={{flexDirection:'row', gap:8, marginTop:8}}>
        <Button mode="contained" onPress={load}>Apply</Button>
        <Button mode="outlined" onPress={()=>{ setFilters({}); load(); }}>Reset</Button>
      </View>

      <FlatList
        style={{marginTop:12}}
        data={data}
        keyExtractor={(item)=>item.id}
        renderItem={({item})=>(
          <Card style={{marginBottom:10}}>
            <Card.Title title={`${item.name}`} subtitle={`${item.mobile} • ${item.experience} • ${item.skill.join(', ')}`} right={()=>(
              <Menu visible={menuVisible===item.id} onDismiss={()=>setMenuVisible(null)} anchor={<Button onPress={()=>setMenuVisible(item.id)}>Status: {item.status}</Button>}>
                <Menu.Item onPress={()=>changeStatus(item,'applied')} title="Applied" />
                <Menu.Item onPress={()=>changeStatus(item,'screening')} title="Screening" />
                <Menu.Item onPress={()=>changeStatus(item,'interview')} title="Interview" />
                <Menu.Item onPress={()=>changeStatus(item,'offered')} title="Offered" />
                <Menu.Item onPress={()=>changeStatus(item,'rejected')} title="Rejected" />
                <Menu.Item onPress={()=>changeStatus(item,'hired')} title="Hired" />
              </Menu>
            )} />
          </Card>
        )}
      />
    </View>
  );
}
