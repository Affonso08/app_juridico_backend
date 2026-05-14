import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'dart:html' as html;

class ClienteDetalhesScreen extends StatefulWidget {
  final String clienteId;
  final Map<String, dynamic> dadosCliente;

  const ClienteDetalhesScreen({
    super.key,
    required this.clienteId,
    required this.dadosCliente,
  });

  @override
  State<ClienteDetalhesScreen> createState() =>
      _ClienteDetalhesScreenState();
}

class _ClienteDetalhesScreenState
    extends State<ClienteDetalhesScreen> {
  final String apiBase = 'http://localhost:3000';

  List processosDoCliente = [];
  List audienciasDoCliente = [];
  List documentosDoCliente = [];

  bool carregando = true;

  @override
  void initState() {
    super.initState();
    carregarDados();
  }

  Future<void> carregarDados() async {
    await buscarProcessos();
    await buscarAudiencias();
    await buscarDocumentos();

    setState(() {
      carregando = false;
    });
  }

  Future<void> buscarProcessos() async {
    final response = await http.get(
      Uri.parse('$apiBase/api/processos'),
    );

    if (response.statusCode == 200) {
      final todosProcessos = jsonDecode(response.body);

      processosDoCliente = todosProcessos.where((processo) {
        return processo['cliente_id'].toString() ==
            widget.clienteId.toString();
      }).toList();
    }
  }

  Future<void> buscarAudiencias() async {
    final response = await http.get(
      Uri.parse('$apiBase/api/audiencias'),
    );

    if (response.statusCode == 200) {
      final todasAudiencias = jsonDecode(response.body);

      audienciasDoCliente = todasAudiencias.where((audiencia) {
        return audiencia['cliente_id'].toString() ==
            widget.clienteId.toString();
      }).toList();
    }
  }

  Future<void> buscarDocumentos() async {
    final response = await http.get(
      Uri.parse('$apiBase/api/documentos/${widget.clienteId}'),
    );

    if (response.statusCode == 200) {
      documentosDoCliente = jsonDecode(response.body);
    }
  }

  void abrirPdf(String caminhoArquivo) {
    final url = '$apiBase/$caminhoArquivo';

    html.window.open(url, '_blank');
  }

  @override
  Widget build(BuildContext context) {
    final String nomeCliente =
        widget.dadosCliente['nome'] ?? 'Cliente';

    return Scaffold(
      appBar: AppBar(
        title: Text(nomeCliente),
        backgroundColor: const Color(0xFF0D1B2A),
        foregroundColor: Colors.white,
        leading: IconButton(
          icon: const Icon(Icons.arrow_back),
          onPressed: () {
            Navigator.pop(context);
          },
        ),
      ),

      body: carregando
          ? const Center(
              child: CircularProgressIndicator(),
            )
          : Padding(
              padding: const EdgeInsets.all(20),
              child: ListView(
                children: [
                  Card(
                    child: ListTile(
                      leading: const CircleAvatar(
                        backgroundColor: Color(0xFF0D1B2A),
                        child: Icon(
                          Icons.person,
                          color: Colors.white,
                        ),
                      ),
                      title: Text(
                        nomeCliente,
                        style: const TextStyle(
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                      subtitle: Text(
                        'Documento: ${widget.dadosCliente['documento'] ?? ''}\n'
                        'Telefone: ${widget.dadosCliente['telefone'] ?? ''}',
                      ),
                      isThreeLine: true,
                    ),
                  ),

                  const SizedBox(height: 25),

                  secaoTitulo('Processos'),

                  processosDoCliente.isEmpty
                      ? const Card(
                          child: ListTile(
                            leading: Icon(Icons.gavel),
                            title: Text(
                              'Nenhum processo cadastrado.',
                            ),
                          ),
                        )
                      : Column(
                          children: processosDoCliente.map((processo) {
                            return Card(
                              child: ListTile(
                                leading: const Icon(Icons.gavel),
                                title: Text(
                                  processo['numero'] ?? '',
                                ),
                                subtitle: Text(
                                  'Status: ${processo['status'] ?? ''}\n'
                                  'Audiência: ${processo['audiencia'] ?? ''}\n'
                                  'Observações: ${processo['observacoes'] ?? ''}',
                                ),
                                isThreeLine: true,
                              ),
                            );
                          }).toList(),
                        ),

                  const SizedBox(height: 25),

                  secaoTitulo('Audiências'),

                  audienciasDoCliente.isEmpty
                      ? const Card(
                          child: ListTile(
                            leading: Icon(Icons.event),
                            title: Text(
                              'Nenhuma audiência cadastrada.',
                            ),
                          ),
                        )
                      : Column(
                          children: audienciasDoCliente.map((audiencia) {
                            return Card(
                              child: ListTile(
                                leading: const Icon(Icons.event),
                                title: Text(
                                  '${audiencia['data_audiencia'] ?? ''} às ${audiencia['hora'] ?? ''}',
                                ),
                                subtitle: Text(
                                  'Processo: ${audiencia['processo'] ?? ''}\n'
                                  'Local: ${audiencia['local_audiencia'] ?? ''}\n'
                                  'Observações: ${audiencia['observacoes'] ?? ''}',
                                ),
                                isThreeLine: true,
                              ),
                            );
                          }).toList(),
                        ),

                  const SizedBox(height: 25),

                  secaoTitulo('Documentos'),

                  documentosDoCliente.isEmpty
                      ? const Card(
                          child: ListTile(
                            leading: Icon(Icons.description),
                            title: Text(
                              'Nenhum documento enviado.',
                            ),
                          ),
                        )
                      : Column(
                          children: documentosDoCliente.map((documento) {
                            return Card(
                              child: ListTile(
                                leading: const Icon(Icons.picture_as_pdf),
                                title: Text(
                                  documento['nome_arquivo'] ?? 'Documento',
                                ),
                                subtitle: Text(
                                  documento['created_at'] ?? '',
                                ),
                                trailing: ElevatedButton.icon(
                                  style: ElevatedButton.styleFrom(
                                    backgroundColor:
                                        const Color(0xFF0D1B2A),
                                    foregroundColor: Colors.white,
                                  ),
                                  onPressed: () {
                                    abrirPdf(
                                      documento['caminho_arquivo'],
                                    );
                                  },
                                  icon: const Icon(Icons.open_in_new),
                                  label: const Text('Abrir'),
                                ),
                              ),
                            );
                          }).toList(),
                        ),
                ],
              ),
            ),
    );
  }

  Widget secaoTitulo(String titulo) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 10),
      child: Text(
        titulo,
        style: const TextStyle(
          fontSize: 22,
          fontWeight: FontWeight.bold,
        ),
      ),
    );
  }
}