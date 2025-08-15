import React, { useEffect, useState } from 'react';
import { View, FlatList } from 'react-native';
import { Button, TextInput, Card, Menu, Text } from 'react-native-paper';
import { MockApi, Job } from '../services/mockApi';
import { useNavigation } from '@react-navigation/native';

export default function JobsScreen() {
  const [data, setData] = useState<Job[]>([]);
  const [filters, setFilters] = useState<any>({ sort: 'createdAt_desc' });
  const [menuVisible, setMenuVisible] = useState<string|null>(null);
  const nav = useNavigation<any>();

  const load = async () => {
    const res = await MockApi.listJobs(filters);
    setData(res);
  };

  useEffect(()=>{ load(); }, []);

  const changeStatus = async (job: Job, status: string) => {
    await MockApi.updateJobStatus(job.id, status);
    load();
    setMenuVisible(null);
  };

  return (
    <View style={{flex:1, padding:12}}>
      <View style={{flexDirection:'row', gap:8}}>
        <TextInput style={{flex:1}} label="Skill" value={filters.skill||''} onChangeText={(t)=>setFilters({...filters, skill:t})} />
        <TextInput style={{flex:1}} label="Location" value={filters.location||''} onChangeText={(t)=>setFilters({...filters, location:t})} />
      </View>
      <View style={{flexDirection:'row', gap:8, marginTop:8}}>
        <TextInput style={{flex:1}} label="Experience" value={filters.experienceLevel||''} onChangeText={(t)=>setFilters({...filters, experienceLevel:t})} />
        <TextInput style={{flex:1}} label="Status" value={filters.status||''} onChangeText={(t)=>setFilters({...filters, status:t})} />
      </View>
      <View style={{flexDirection:'row', gap:8, marginTop:8}}>
        <Button mode="contained" onPress={load}>Apply</Button>
        <Button mode="outlined" onPress={()=>{ setFilters({ sort:'createdAt_desc'}); load(); }}>Reset</Button>
        <Button mode="contained" onPress={()=>nav.navigate('JobForm')}>Post Job</Button>
        <Button mode="text" onPress={()=>nav.navigate('Login')}>Logout</Button>
      </View>

      <FlatList
        style={{marginTop:12}}
        data={data}
        keyExtractor={(item)=>item.id}
        renderItem={({item})=>(
          <Card style={{marginBottom:10}}>
            <Card.Title title={`${item.role}`} subtitle={`${item.location} • ${item.experienceLevel} • ${item.skill.join(', ')}`} right={()=>(
              <Menu visible={menuVisible===item.id} onDismiss={()=>setMenuVisible(null)} anchor={<Button onPress={()=>setMenuVisible(item.id)}>Status: {item.status}</Button>}>
                <Menu.Item onPress={()=>changeStatus(item,'open')} title="Open" />
                <Menu.Item onPress={()=>changeStatus(item,'on-hold')} title="On Hold" />
                <Menu.Item onPress={()=>changeStatus(item,'closed')} title="Closed" />
              </Menu>
            )} />
            <Card.Actions>
              <Button onPress={()=>nav.navigate('Candidates', { jobId: item.id })}>View Candidates</Button>
            </Card.Actions>
          </Card>
        )}
      />
    </View>
  );
}
