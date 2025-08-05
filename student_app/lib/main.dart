import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'dart:convert';
import 'package:intl/intl.dart';

// מודל להזמנה
class LessonInvite {
  final int id;
  final String teacherName;
  final String status;
  final String scheduledAt;

  LessonInvite({
    required this.id,
    required this.teacherName,
    required this.status,
    required this.scheduledAt,
  });

  factory LessonInvite.fromJson(Map<String, dynamic> json) {
    return LessonInvite(
      id: json['id'],
      teacherName: json['teacher']?['name'] ?? 'Unknown',
      status: json['status'].toString(),
      scheduledAt: json['scheduled_at'] ?? '',
    );
  }
}

// שליפת הנתונים מהשרת
Future<List<LessonInvite>> fetchInvites() async {
  final response = await http.get(Uri.parse('http://10.0.0.15:3000/lessonInvites'));

  if (response.statusCode == 200) {
    final List data = json.decode(response.body);
    return data.map((json) => LessonInvite.fromJson(json)).toList();
  } else {
    throw Exception('Failed to load invites');
  }
}

// עדכון סטטוס
Future<void> updateInviteStatus(int id, int status) async {
  final response = await http.patch(
    Uri.parse('http://10.0.0.15:3000/lessonInvites/$id'),
    headers: {'Content-Type': 'application/json'},
    body: json.encode({'status': status}),
  );

  if (response.statusCode != 200) {
    throw Exception('Failed to update invite');
  }
}

void main() {
  runApp(const MyApp());
}

class MyApp extends StatefulWidget {
  const MyApp({super.key});

  @override
  State<MyApp> createState() => _MyAppState();
}

class _MyAppState extends State<MyApp> {
  late Future<List<LessonInvite>> _futureInvites;
  List<LessonInvite> _invites = [];

  @override
  void initState() {
    super.initState();
    _futureInvites = fetchInvites();
  }

  void _approveInvite(int index) async {
    final invite = _invites[index];
    await updateInviteStatus(invite.id, 1);
    setState(() {
      _invites[index] = LessonInvite(
        id: invite.id,
        teacherName: invite.teacherName,
        status: '1',
        scheduledAt: invite.scheduledAt,
      );
    });
  }

  void _rejectInvite(int index) async {
    final invite = _invites[index];
    await updateInviteStatus(invite.id, 2);
    setState(() {
      _invites.removeAt(index);
    });
  }

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      title: 'ההזמנות שלי',
      home: Scaffold(
        appBar: AppBar(title: const Text('הקורסים שלי')),
        body: FutureBuilder<List<LessonInvite>>(
          future: _futureInvites,
          builder: (context, snapshot) {
            if (snapshot.connectionState == ConnectionState.waiting) {
              return const Center(child: CircularProgressIndicator());
            } else if (snapshot.hasError) {
              return Center(child: Text('שגיאה: ${snapshot.error}'));
            } else if (!snapshot.hasData || snapshot.data!.isEmpty) {
              return const Center(child: Text('אין הזמנות זמינות.'));
            } else {
              _invites = snapshot.data!;
              return ListView.builder(
                itemCount: _invites.length,
                itemBuilder: (context, index) {
                  final invite = _invites[index];
                  final isPending = invite.status == '0';

                  return Card(
                    margin: const EdgeInsets.symmetric(vertical: 6, horizontal: 10),
                    child: ListTile(
                      title: Text('Teacher Name: ${invite.teacherName}'),
                      subtitle: Text(formatDateTime(invite.scheduledAt)),
                      trailing: isPending
                          ? Row(
                              mainAxisSize: MainAxisSize.min,
                              children: [
                                IconButton(
                                  icon: const Icon(Icons.check, color: Colors.green),
                                  onPressed: () async {
                                    try {
                                      _approveInvite(index);
                                      ScaffoldMessenger.of(context).showSnackBar(
                                        const SnackBar(content: Text('הזמנה אושרה')),
                                      );
                                    } catch (e) {
                                      ScaffoldMessenger.of(context).showSnackBar(
                                        SnackBar(content: Text('שגיאה: $e')),
                                      );
                                    }
                                  },
                                ),
                                IconButton(
                                  icon: const Icon(Icons.close, color: Colors.red),
                                  onPressed: () async {
                                    try {
                                      _rejectInvite(index);
                                      ScaffoldMessenger.of(context).showSnackBar(
                                        const SnackBar(content: Text('הזמנה נדחתה')),
                                      );
                                    } catch (e) {
                                      ScaffoldMessenger.of(context).showSnackBar(
                                        SnackBar(content: Text('שגיאה: $e')),
                                      );
                                    }
                                  },
                                ),
                              ],
                            )
                          : const Text('מאושר', style: TextStyle(color: Colors.green)),
                    ),
                  );
                },
              );
            }
          },
        ),
      ),
    );
  }
}

String formatDateTime(String rawDate) {
  try {
    final dateTime = DateTime.parse(rawDate).toLocal();
    final formatter = DateFormat('dd/MM/yyyy - HH:mm');
    return formatter.format(dateTime);
  } catch (e) {
    return rawDate;
  }
}
