import { Injectable } from '@angular/core';
import { PoDynamicFormField, ForceOptionComponentEnum, PoTableColumn, PoLookupFilteredItemsParams } from '@po-ui/ng-components';
import { Observable } from 'rxjs';
import { CustomerService } from './domain/customer.service';
import { SellerService } from './domain/seller.service';
import { PaymentTermsService } from './domain/payment-terms.service';
import { CityService } from './domain/city.service';
import { ProductService } from './domain/product.service';

@Injectable({
  providedIn: 'root'
})
export class FieldsService {

  constructor(
    private customerService: CustomerService,
    private sellerService: SellerService,
    private paymentTermsService: PaymentTermsService,
    private cityService: CityService,
    private productService: ProductService,
  ) { }

    private readonly branches: Array<any> = [
      { name: 'São Camilo',          id: "01010003", isQuotation: true   },
      { name: 'São Camilo',          id: "01010003", isQuotation: true   },
      { name: 'São Paulo',           id: "01020009", isQuotation: false  },
      { name: 'Rio de Janeiro',      id: "01030010", isQuotation: false  },
    ]

    private readonly loadingLocations: Array<any> = [
      { id: 'SS', name: 'Serv Sal',       branch: "01010003" },
      { id: 'JS', name: 'Jassal',         branch: "01010003" },
      { id: 'FS', name: 'F Souto',        branch: "01010003" },
      { id: 'SP', name: 'São Paulo',      branch: "01020009" },
      { id: 'RJ', name: 'Rio de Janeiro', branch: "01030010" },
    ]

    private readonly budgetStatuses: Array<any> = [
      { budgetStatus: 'Cotação pendente',         code: "CP" },
      { budgetStatus: 'Cotação rejeitada',        code: "CR" },
      { budgetStatus: 'Pré Pedido pendente',      code: "PP" },
      { budgetStatus: 'Pré pedido em aprovação',  code: "PE" },
      { budgetStatus: 'Pré Pedido rejeitado',     code: "PR" },
      { budgetStatus: 'Pré Pedido aprovado',      code: "PA" },
      { budgetStatus: 'Orçamento expirado',       code: "EX" },
    ];

    private readonly customerCategories: Array<any> = [
      { code: 'DT', label: 'Distribuidor'               },
      { code: 'AT', label: 'Atacado'                    },
      { code: 'VR', label: 'Varejo'                     },
      { code: 'AJ', label: 'Atacarejo'                  },
      { code: 'CB', label: 'Cesta Básica'               },
      { code: 'FS', label: 'Food Service'               },
      { code: 'IA', label: 'Indústria de Alimentos'     },
      { code: 'IT', label: 'Indústria Têxtil'           },
      { code: 'IL', label: 'Indústria de Limpeza'       },
      { code: 'IG', label: 'Indústria Geral'            },
      { code: 'IR', label: 'Indústria de Ração Animal'  },
      { code: 'CH', label: 'Charqueadas'                },
      { code: 'PC', label: 'Pecuaristas e Avicultores'  },
      { code: 'TA', label: 'Tratamento de Água'         },
    ];

    private readonly freightTypes: Array<any> = [
      { freightType: 'CIF', code: 'C' },
      { freightType: 'FOB', code: 'F' },
    ];

    private readonly transportationModes: Array<any> = [
      { transportationMode: 'Rodoviário' , code: 'R' },
      { transportationMode: 'Marítimo'   , code: 'M' },
    ];

    private readonly containerTypes: Array<any> = [
      { containerType: 'Container 20'    , code: 'C20' },
      { containerType: 'Container 40'    , code: 'C40' },
    ];

    private readonly unloadingTypes: Array<any> = [
      { unloadingType: 'Por conta do cliente' ,                 code: 'C' },
      { unloadingType: 'Por conta do motorista (Leva Chapas)',  code: 'L' },
      { unloadingType: 'Por conta do motorista (Paga Taxa)',    code: 'P' },
    ];

    private readonly cargoTypes: Array<any> = [
      { cargoType: 'Batida'                       , code: 'BT' },
      { cargoType: 'Pallet PBR com Forro'         , code: 'PC' },
      { cargoType: 'Pallet PBR sem Forro'         , code: 'PS' },
      { cargoType: 'Pallet Descartável com Forro' , code: 'DC' },
      { cargoType: 'Pallet Descartável sem Forro' , code: 'DS' },
    ];

    private readonly states: Array<any> = [
      { code: 'AC', label: 'Acre' },
      { code: 'AL', label: 'Alagoas' },
      { code: 'AP', label: 'Amapá' },
      { code: 'AM', label: 'Amazonas' },
      { code: 'BA', label: 'Bahia' },
      { code: 'CE', label: 'Ceará' },
      { code: 'DF', label: 'Distrito Federal' },
      { code: 'ES', label: 'Espírito Santo' },
      { code: 'GO', label: 'Goiás' },
      { code: 'MA', label: 'Maranhão' },
      { code: 'MT', label: 'Mato Grosso' },
      { code: 'MS', label: 'Mato Grosso do Sul' },
      { code: 'MG', label: 'Minas Gerais' },
      { code: 'PA', label: 'Pará' },
      { code: 'PB', label: 'Paraíba' },
      { code: 'PR', label: 'Paraná' },
      { code: 'PE', label: 'Pernambuco' },
      { code: 'PI', label: 'Piauí' },
      { code: 'RJ', label: 'Rio de Janeiro' },
      { code: 'RN', label: 'Rio Grande do Norte' },
      { code: 'RS', label: 'Rio Grande do Sul' },
      { code: 'RO', label: 'Rondônia' },
      { code: 'RR', label: 'Roraima' },
      { code: 'SC', label: 'Santa Catarina' },
      { code: 'SP', label: 'São Paulo' },
      { code: 'SE', label: 'Sergipe' },
      { code: 'TO', label: 'Tocantins' }
    ]

  public getFields(env: any): Array<PoDynamicFormField> {
    let fields = [
      {
        property: 'loadingLocation',
        label: 'Unidade Carreg.',
        visible: true,
        required: true,
        showRequired: true,
        disabled: !!env.headerData.loadingLocation,
        noAutocomplete: true,
        gridColumns: 4,
        options: this.loadingLocations,
        type: 'string',
        fieldValue: 'id',
        fieldLabel: 'name',
        order: 1,
      },
      {
        property: 'branchId',
        label: 'Filial',
        visible: true,
        required: true,
        showRequired: false,
        disabled: true,
        noAutocomplete: true,
        gridColumns: 2,
        options: this.branches,
        forceOptionsComponentType: ForceOptionComponentEnum.select,
        type: 'string',
        fieldValue: 'id',
        fieldLabel: 'name',
        order: 1,
      },
      {
        property: 'budgetId',
        label: 'Cód. Orçamento',
        visible: true,
        required: false,
        showRequired: false,
        disabled: true,
        noAutocomplete: true,
        gridColumns: 2,
        type: 'string',
        order: 1,
      },
      {
        property: 'budgetStatus',
        label: 'Sit. Orçamento',
        visible: true,
        required: false,
        showRequired: false,
        disabled: true,
        noAutocomplete: true,
        gridColumns: 4,
        options: this.budgetStatuses,
        type: 'string',
        fieldValue: 'code',
        fieldLabel: 'budgetStatus',
        order: 1,
      },
      {
        property: 'customerId',
        label: 'Cliente',
        visible: true,
        required: true,
        showRequired: true,
        disabled: !env.headerData.loadingLocation || env.isViewMode(),
        noAutocomplete: true,
        minLength: 3,
        maxLength: 6,
        gridColumns: 6,
        type: 'string',
        searchService: this.customerService,
        columns: [
          { property: 'codigoLoja', label: 'Código' },
          { property: 'cgc', label: 'CNPJ' },
          { property: 'tipo', label: 'Tipo' },
          { property: 'razaoSocial', label: 'Nome' },
        ],
        format: ['cgc', 'razaoSocial'],
        fieldLabel: 'razaoSocial',
        fieldValue: 'codigoLoja',
        order: 1,
      },
      /*
      {
        property: 'customerIdDisabled',
        label: 'Cliente',
        visible: !!env.headerData.customerId,
        required: true,
        showRequired: true,
        disabled: true,
        noAutocomplete: true,
        minLength: 3,
        maxLength: 6,
        gridColumns: 6,
        type: 'string',
        searchService: this.customerService,
        columns: [
          { property: 'codigo', label: 'Código' },
          { property: 'cgc', label: 'CNPJ' },
          { property: 'tipo', label: 'Tipo' },
          { property: 'razaoSocial', label: 'Nome' },
        ],
        format: ['cgc', 'razaoSocial'],
        fieldLabel: 'razaoSocial',
        fieldValue: 'codigoLoja',
        order: 1,
      },
      */
      {
        property: 'customerHasIE',
        label: 'Possui IE?',
        visible: true,
        required: false,
        showRequired: false,
        disabled: true,
        noAutocomplete: true,
        maxLength: 3,
        gridColumns: 2,
        options: [
          { label: 'Sim', code: true  },
          { label: 'Sim', code: true  },
          { label: 'Não', code: false },
          { label: 'Não', code: false },
        ],
        type: 'boolean',
        fieldValue: 'code',
        fieldLabel: 'label',
        order: 1,
      },
      {
        property: 'customerCategory',
        label: 'Categoria Cliente',
        visible: true,
        required: false,
        showRequired: false,
        disabled: true,
        noAutocomplete: true,
        maxLength: 20,
        gridColumns: 4,
        options: this.customerCategories,
        type: 'string',
        fieldValue: 'code',
        fieldLabel: 'label',
        order: 1,
      },
      {
        property: 'sellerId',
        label: 'Vendedor',
        visible: true,
        required: true,
        showRequired: true,
        disabled: !env.headerData.loadingLocation || !this.isInternalUser || env.isViewMode(),
        noAutocomplete: true,
        maxLength: 6,
        gridColumns: 4,
        type: 'string',
        searchService: this.sellerService,
        columns: [
          { property: 'codigo',   label: 'Código'   },
          { property: 'nome',     label: 'Nome'     },
          { property: 'cgc',      label: 'CPF/CNPJ' },
          { property: 'tipo',     label: 'Tipo'     },
        ],
        format: ['codigo', 'nome'],
        fieldLabel: 'nome',
        fieldValue: 'codigo',
        order: 1,
      },
      {
        property: 'paymentTerms',
        label: 'Cond. Pag. Produtos',
        visible: true,
        required: true,
        showRequired: true,
        disabled: !env.headerData.branchId || env.isViewMode(),
        noAutocomplete: true,
        minLength: 3,
        maxLength: 40,
        gridColumns: 3,
        type: 'string',
        searchService: this.paymentTermsService,
        columns: [
          { property: 'codigo', label: 'Código' },
          { property: 'descricao', label: 'Descrição' },
        ],
        format: ['codigo', 'descricao'],
        fieldLabel: 'descricao',
        fieldValue: 'codigo',
        order: 1,
      },
      {
        property: 'financialDiscount',
        label: 'Desconto Financ. (%)',
        visible: true,
        required: false,
        showRequired: false,
        disabled: !env.headerData.branchId || env.isViewMode(),
        noAutocomplete: true,
        type: 'currency',
        maxLength: 5,
        gridColumns: 2,
        format: '1.2-2',
        order: 1
      },
      {
        property: 'observation',
        label: 'Observação',
        visible: true,
        required: false,
        showRequired: false,
        disabled: !env.headerData.branchId || env.isViewMode(),
        noAutocomplete: true,
        maxLength: 120,
        gridColumns: 12,
        type: 'string',
        rows: 1,
        order: 1,
      },
      {
        property: 'freightType',
        label: 'Tipo Frete',
        visible: true,
        required: true,
        showRequired: true,
        disabled: env.isViewMode(),
        noAutocomplete: true,
        maxLength: 3,
        gridColumns: 3,
        options: this.freightTypes,
        forceOptionsComponentType: ForceOptionComponentEnum.select,
        type: 'string',
        fieldValue: 'code',
        fieldLabel: 'freightType',
        order: 2,
      },
      {
        property: 'freightPaymentTerms',
        label: 'Cond. Pag. Frete',
        visible: (env.isQuotationBranch || !env.headerData.branchId) && env.headerData.freightType !== 'F',
        required: true,
        showRequired: false,
        disabled: !env.headerData.freightType,
        noAutocomplete: true,
        minLength: 3,
        maxLength: 40,
        gridColumns: 3,
        type: 'string',
        searchService: this.paymentTermsService,
        columns: [
          { property: 'codigo', label: 'Código' },
          { property: 'descricao', label: 'Descrição' },
        ],
        format: ['codigo', 'descricao'],
        fieldLabel: 'descricao',
        fieldValue: 'codigo',
        order: 2,
      },
      {
        property: 'freightCost',
        label: 'Frete Base (R$/Ton)',
        visible: true,
        required: false,
        showRequired: false,
        noAutocomplete: true,
        disabled: !env.headerData.freightResponsible || env.headerData.freightType === 'F',
        type: 'currency',
        maxLength: 20,
        gridColumns: 2,
        format: '1.2-2',
        order: 2
      },
      {
        property: 'freightResponsible',
        label: 'Vendedor Responsável pelo Frete?',
        visible: true,
        required: false,
        showRequired: false,
        noAutocomplete: true,
        disabled: !env.headerData.freightType,
        type: 'boolean',
        booleanTrue: 'Sim',
        booleanFalse: 'Não',
        gridColumns: 3,
        order: 2
      },
      {
        property: 'transportationMode',
        label: 'Tipo de Veículo',
        visible: true,
        required: false,
        showRequired: false,
        disabled: !env.isQuotationBranch || !env.headerData.freightType,
        noAutocomplete: true,
        minLength: 1,
        maxLength: 1,
        gridColumns: 2,
        options: this.transportationModes,
        forceOptionsComponentType: ForceOptionComponentEnum.select,
        type: 'string',
        fieldValue: 'code',
        fieldLabel: 'transportationMode',
        order: 2,
      },
      {
        property: 'containerType',
        label: 'Tipo de Container',
        visible: env.headerData.transportationMode === 'M',
        required: false,
        showRequired: false,
        disabled: false,
        noAutocomplete: true,
        minLength: 2,
        maxLength: 2,
        gridColumns: 2,
        options: this.containerTypes,
        forceOptionsComponentType: ForceOptionComponentEnum.select,
        type: 'string',
        fieldValue: 'code',
        fieldLabel: 'containerType',
        order: 2,
      },
      {
        property: 'customerVehicle',
        label: 'Veículo Próprio?',
        visible: env.headerData.transportationMode === 'R',
        required: false,
        showRequired: false,
        noAutocomplete: true,
        disabled: env.headerData.freightType !== 'F',
        type: 'boolean',
        booleanTrue: 'Sim',
        booleanFalse: 'Não',
        gridColumns: 2,
        order: 2
      },
      {
        property: 'maxLoad',
        label: 'Carga Máxima (kg)',
        visible: env.isQuotationBranch || !env.headerData.branchId,
        required: true,
        showRequired: false,
        noAutocomplete: true,
        disabled: !env.headerData.freightType || env.headerData.transportationMode === 'M' || !env.headerData.freightType,
        type: 'number',
        maxLength: 10,
        gridColumns: 2,
        format: '1.0-0',
        order: 2
      },
      {
        property: 'unloadingType',
        label: 'Tipo Descarga',
        visible: true,
        required: true,
        showRequired: false,
        disabled: !env.headerData.freightType,
        noAutocomplete: true,
        minLength: 1,
        maxLength: 1,
        gridColumns: 4,
        options: this.unloadingTypes,
        forceOptionsComponentType: ForceOptionComponentEnum.select,
        type: 'string',
        fieldValue: 'code',
        fieldLabel: 'unloadingType',
        order: 2,
      },
      {
        property: 'unloadingCost',
        label: 'Vlr. Descarga (R$/Ton)',
        visible: true,
        required: true,
        showRequired: false,
        disabled: !env.headerData.freightType || env.headerData.unloadingType === 'C',
        noAutocomplete: true,
        type: 'currency',
        maxLength: 20,
        gridColumns: 2,
        format: '1.2-2',
        order: 2
      },
      {
        property: 'destinationState',
        label: 'UF Destino',
        visible: true,
        required: true,
        showRequired: false,
        disabled: !env.headerData.freightType,
        noAutocomplete: true,
        maxLength: 2,
        gridColumns: 2,
        type: 'string',
        options: this.states,
        fieldValue: 'code',
        fieldLabel: 'code',
        order: 2,
      },
      {
        property: 'destinationCity',
        label: 'Cidade Destino',
        visible: true,
        required: true,
        showRequired: false,
        disabled: !env.headerData.freightType,
        gridColumns: 4,
        type: 'string',
        searchService: {
          getFilteredItems: (filteredParams: PoLookupFilteredItemsParams): Observable<any> => {
            const enhancedParams = {
              ...filteredParams,
              filterParams: {
                ...filteredParams.filterParams,
                state: env.headerData.destinationState || ''
              }
            };
            return this.cityService.getFilteredItems(enhancedParams);
          },
          getObjectByValue: (city: string): Observable<any> => {
            return this.cityService.getObjectByValue(env.headerData.destinationState + city);
          }
        },
        columns: [
          { property: 'codigo', label: 'Código IBGE' },
          { property: 'cidade', label: 'Cidade' },
          { property: 'estado', label: 'Estado' },
        ],
        format: ['codigo', 'cidade'],
        fieldLabel: 'cidade',
        fieldValue: 'codigo',
        order: 2,
      },
      {
        property: 'cargoType',
        label: 'Tipo Carga',
        visible: true,
        required: true,
        showRequired: false,
        disabled: !env.headerData.freightType,
        noAutocomplete: true,
        minLength: 2,
        maxLength: 2,
        gridColumns: 3,
        options: this.cargoTypes,
        type: 'string',
        fieldValue: 'code',
        fieldLabel: 'cargoType',
        order: 2,
      },
      {
        property: 'palletPattern10x1',
        label: 'Padrão Palete 10x1',
        visible: true,
        required: true,
        showRequired: false,
        noAutocomplete: true,
        disabled: !env.headerData.freightType || env.headerData.cargoType === 'BT',
        type: 'number',
        maxLength: 3,
        gridColumns: 2,
        format: '1.0-0',
        order: 2
      },
      {
        property: 'palletPattern30x1',
        label: 'Padrão Palete 30x1',
        visible: true,
        required: true,
        showRequired: false,
        noAutocomplete: true,
        disabled: !env.headerData.freightType || env.headerData.cargoType === 'BT',
        type: 'number',
        maxLength: 3,
        gridColumns: 2,
        format: '1.0-0',
        order: 2
      },
      {
        property: 'palletPattern25kg',
        label: 'Padrão Palete 25kg',
        visible: true,
        required: true,
        showRequired: false,
        noAutocomplete: true,
        disabled: !env.headerData.freightType || env.headerData.cargoType === 'BT',
        type: 'number',
        maxLength: 3,
        gridColumns: 2,
        format: '1.0-0',
        order: 2
      },
      {
        property: 'palletReturn',
        label: 'Devolução Pallet?',
        visible: true,
        required: false,
        showRequired: false,
        noAutocomplete: true,
        disabled: !env.headerData.freightType || env.headerData.cargoType === 'BT' || env.headerData.freightType === 'F',
        type: 'boolean',
        booleanTrue: 'Sim',
        booleanFalse: 'Não',
        gridColumns: 2,
        order: 2
      },
      {
        property: 'freightICMSPauta',
        label: 'Frete Pauta (R$)',
        visible: true,
        required: false,
        showRequired: false,
        noAutocomplete: true,
        disabled: true,
        type: 'currency',
        maxLength: 20,
        gridColumns: 2,
        format: '1.2-2',
        order: 2
      }
    ];
    if (env.isViewMode()) {
      fields = fields.map(field => {
        field.disabled = true;
        return field;
      });
    }
    return fields;
  }

  public getColumns(env: any, component: string = 'table'): Array<any> {
    return [
      {
        property: 'actions',
        label: ' ',
        type: 'icon',
        visible: component === 'table' && !env.isViewMode(),
        icons: [
          {
            action: env.onAddRow.bind(env),
            icon: 'an an-plus',
            tooltip: 'Adicionar produto',
            value: 'add'
          },
          {
            action: env.onModifyRow.bind(env),
            icon: 'an an-note-pencil',
            tooltip: 'Alterar produto',
            value: 'edit'
          }
        ]
      },
      {
        property: 'item',
        label: 'Item',
        type: 'string',
        required: true,
        showRequired: false,
        disabled: true,
        noAutocomplete: true,
        minLength: 2,
        maxLength: 4,
        gridColumns: 1,
      },
      {
        property: 'productId',
        label: 'Cód. Produto',
        type: 'string',
        required: true,
        showRequired: false,
        disabled: env.isViewMode(),
        noAutocomplete: true,
        maxLength: 20,
        searchService: {
          getFilteredItems: (filteredParams: PoLookupFilteredItemsParams): Observable<any> => {
            const enhancedParams = {
              ...filteredParams,
              filterParams: {
                ...filteredParams.filterParams,
                loadingLocation: env.headerData.loadingLocation || ''
              }
            };
            return this.productService.getFilteredItems(enhancedParams);
          },
          getObjectByValue: (value: string): Observable<any> => {
            return this.productService.getObjectByValue(value);
          }
        },
        columns: [
          { property: 'codigo', label: 'Código' },
          { property: 'descricao', label: 'Descrição' },
        ],
        format: ['codigo'],
        fieldValue: 'codigo',
        gridColumns: 2,
      },
      {
        property: 'productDescription',
        label: 'Desc. Produto',
        type: 'string',
        required: false,
        showRequired: false,
        disabled: true,
        noAutocomplete: true,
        maxLength: 60,
        gridColumns: 5,
      },
      {
        property: 'amount',
        label: 'Quantidade',
        type: 'number',
        required: true,
        showRequired: false,
        disabled: env.isViewMode(),
        noAutocomplete: true,
        maxLength: 10,
        gridColumns: 2,
        format: component == 'form' ? '1.2-2' : '1.2-2',
      },
      {
        property: 'packagingType',
        label: 'Embalagem',
        type: 'string',
        required: false,
        showRequired: false,
        disabled: true,
        noAutocomplete: true,
        maxLength: 20,
        gridColumns: 2,
      },
      {
        property: 'fobBasePrice',
        label: 'Valor Base',
        type: 'currency',
        required: env.isQuotationBranch,
        showRequired: false,
        visible: true,
        disabled: env.isViewMode() || !env.isQuotationBranch,
        noAutocomplete: true,
        maxLength: 20,
        gridColumns: 2,
        format: component == 'form' ? '1.2-2' : null,
      },
      {
        property: 'unitPrice',
        label: 'Valor Unit. Efetivo',
        type: 'currency',
        required: false,
        showRequired: false,
        disabled: true,
        noAutocomplete: true,
        maxLength: 20,
        gridColumns: 2,
        format: component == 'form' ? '1.2-2' : null,
      },
      {
        property: 'totalPrice',
        label: 'Valor Total',
        type: 'currency',
        required: false,
        showRequired: false,
        disabled: true,
        noAutocomplete: true,
        maxLength: 20,
        gridColumns: 2,
        format: component == 'form' ? '1.2-2' : null,
      },
      {
        property: 'tes',
        label: 'TES',
        type: 'string',
        required: false,
        showRequired: false,
        disabled: false,
        visible: false,
        noAutocomplete: true,
        maxLength: 3,
        gridColumns: 2,
      },
      {
        property: 'comissionPercentage',
        label: 'Comissão (%)',
        type: 'number',
        required: false,
        showRequired: false,
        disabled: true,
        noAutocomplete: true,
        maxLength: 4,
        gridColumns: 2,
        format: component == 'form' ? '1.2-2' : null,
      },
      {
        property: 'comissionUnitValue',
        label: 'Vl. Unit. Comissão',
        type: 'currency',
        required: false,
        showRequired: false,
        disabled: true,
        noAutocomplete: true,
        maxLength: 20,
        gridColumns: 2,
        format: component == 'form' ? '1.2-2' : null,
      },
      {
        property: 'comissionTotalValue',
        label: 'Vl. Total Comissão',
        type: 'currency',
        required: false,
        showRequired: false,
        disabled: true,
        noAutocomplete: true,
        maxLength: 20,
        gridColumns: 2,
        format: component == 'form' ? '1.2-2' : null,
      },
      {
        property: 'isPriceFixed',
        label: 'Preço Fixo?',
        type: 'boolean',
        required: false,
        showRequired: false,
        disabled: env.isViewMode() || !this.isInternalUser,
        visible: this.isInternalUser,
        noAutocomplete: true,
        gridColumns: 2,
        booleanTrue: 'Sim',
        booleanFalse: 'Não',
      },
      {
        property: 'priceFixedValue',
        label: 'Preço Fixo',
        type: 'currency',
        required: false,
        showRequired: false,
        disabled: env.isViewMode() || !this.isInternalUser || !env.rowData.isPriceFixed,
        visible: this.isInternalUser,
        noAutocomplete: true,
        maxLength: 20,
        gridColumns: 2,
        format: component == 'form' ? '1.2-2' : null,
      },
      {
        property: 'isComissionFixed',
        label: 'Comissão Fixa?',
        type: 'boolean',
        required: false,
        showRequired: false,
        disabled: env.isViewMode() || !this.isInternalUser,
        visible: this.isInternalUser,
        noAutocomplete: true,
        gridColumns: 2,
        booleanTrue: 'Sim',
        booleanFalse: 'Não',
      },
      {
        property: 'comissionFixedPercentage',
        label: 'Comissão Fixa (%)',
        type: 'number',
        required: false,
        showRequired: false,
        disabled: env.isViewMode() || !this.isInternalUser || !env.rowData.isComissionFixed,
        visible: this.isInternalUser,
        noAutocomplete: true,
        maxLength: 4,
        gridColumns: 2,
        format: component == 'form' ? '1.2-2' : null,
      },
      {
        property: 'productNetWeight',
        label: 'Peso Neto Produto',
        type: 'number',
        required: false,
        showRequired: false,
        disabled: true,
        visible: false,
        noAutocomplete: true,
        maxLength: 20,
        gridColumns: 2,
        format: component == 'form' ? '1.2-2' : null,
      },
      {
        property: 'productGrossWeight',
        label: 'Peso Bruto Produto',
        type: 'number',
        required: false,
        showRequired: false,
        disabled: true,
        visible: false,
        noAutocomplete: true,
        maxLength: 20,
        gridColumns: 2,
        format: component == 'form' ? '1.2-2' : null,
      },
      {
        property: 'packagingFormat',
        label: 'Formato Embalagem',
        type: 'string',
        required: false,
        showRequired: false,
        disabled: false,
        visible: false,
        noAutocomplete: true,
        maxLength: 3,
        gridColumns: 2,
      },
    ]
  }

  public get getBranches(): Array<any> {
    return this.branches;
  }
  
  public isQuotationBranch(branchId: string): boolean {
    return this.branches.find(branch => branch.code === branchId)?.isQuotation ?? false;
  }

  public getBranchByLocation(locationId: string): any {
    const branchId = this.loadingLocations.find(location => location.id === locationId)?.branch;
    return branchId
  }

  public getBranchNameById(branchId: string): string {
    return this.branches.find(branch => branch.id === branchId)?.name ?? '';
  }

  public getLoadingLocationNameById(locationId: string): string {
    return this.loadingLocations.find(location => location.id === locationId)?.name ?? '';
  }

  public get getLoadingLocations(): Array<any> {
    return this.loadingLocations;
  }

  public get isInternalUser(): boolean {
    return localStorage.getItem('sellerType') === 'I';
  }

  public getCargoTypeById(cargoTypeId: string): string {
    return this.cargoTypes.find(cargoType => cargoType.code === cargoTypeId)?.cargoType ?? '';
  }

}
