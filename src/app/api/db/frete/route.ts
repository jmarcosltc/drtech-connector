import { NextResponse } from 'next/server';
import { executeQuery } from '@/firebird/query';

export async function POST(req: Request) {
    try {
        const config = await req.json();

        if (!config.database || !config.user || !config.password) {
            return NextResponse.json({ error: 'Configuration is missing fields.' }, { status: 400 });
        }

        const query = `
  SELECT
    tb_nota_fiscal_item.nfi_empresa,
    tb_nota_fiscal_item.nfi_produto,
    tb_nota_fiscal_item.nfi_descricao,
    tb_nota_fiscal_item.nfi_quantidade,
    tb_nota_fiscal_item.nfi_valor_unitario,
    tb_nota_fiscal_item.nfi_unidade,
    tb_nota_fiscal_item.nfi_fator_conversao,
    tb_nota_fiscal_item.nfi_qtde_conversao,
    tb_nota_fiscal_item.nfi_icms_valor,
    tb_nota_fiscal_item.nfi_valor_total
  FROM tb_nota_fiscal_item
  JOIN tb_nota_fiscal ON tb_nota_fiscal_item.nfi_nota_fiscal = tb_nota_fiscal.nf_id
  WHERE tb_nota_fiscal.nf_numero = ${config.nf_numero};
`;


        const result = await executeQuery(query, config);

        return NextResponse.json(result);
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
