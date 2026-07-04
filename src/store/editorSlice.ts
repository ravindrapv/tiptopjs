import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Module {
  id: string;
  name: string;
  brand: string;
  country: string;
  language: string;
  description: string;
  createdBy: string;
  createdDate: string;
  html: string;
  status: 'Draft' | 'Approved' | 'Published';
}

export interface GlobalSettings {
  emailWidth: number; // 320 - 750 (default 600)
  backgroundColor: string; // e.g. '#ffffff'
  defaultFont: string; // e.g. 'Arial'
  defaultFontSize: number; // e.g. 16
  defaultFontColor: string; // e.g. '#000000'
}

export interface PageProperties {
  title: string;
  language: string;
  brand: string;
  theme: string;
}

export interface SelectedNodeProperties {
  type: string | null;
  // text specific
  fontSize?: string;
  color?: string;
  alignment?: 'left' | 'center' | 'right' | 'justify';
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  // image specific
  src?: string;
  width?: string;
  height?: string;
  alt?: string;
  // button specific
  label?: string;
  url?: string;
  borderRadius?: string;
  buttonColor?: string;
  textColor?: string;
  padding?: string;
}

interface EditorState {
  modules: Module[];
  activeModuleId: string | null;
  canvasWidth: string; // '600px' (or customized), '768px' (tablet), '375px' (mobile), '100%' (preview/fluid)
  globalSettings: GlobalSettings;
  pageProperties: PageProperties;
  selectedNodeProperties: SelectedNodeProperties;
}

const defaultModules: Module[] = [
  {
    id: '1',
    name: 'Product Launch Announcement',
    brand: 'Aura Bio',
    country: 'Global',
    language: 'English',
    description: 'Newsletter introducing our new bio-tech health tracker with key feature grids and CTAs.',
    createdBy: 'Alex Rivera',
    createdDate: '2026-07-01',
    status: 'Draft',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #ffffff;">
        <h1 style="text-align: center; color: #1e3a8a; font-size: 32px; font-weight: bold; margin-bottom: 10px;">Meet Aura Tracker</h1>
        <p style="text-align: center; font-size: 18px; color: #4b5563; margin-bottom: 24px;">The next generation of wearable bio-technology is here.</p>
        
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
          <tr>
            <td style="width: 50%; padding-right: 10px; vertical-align: top;">
              <img src="https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&auto=format&fit=crop&q=60" alt="Aura Tracker Front View" style="width: 100%; border-radius: 8px; margin-bottom: 12px;" />
              <h3 style="font-size: 18px; font-weight: bold; color: #111827; margin-bottom: 8px;">Continuous Bio-Tracking</h3>
              <p style="font-size: 14px; color: #6b7280; line-height: 1.5;">Monitor heart-rate variability, sleep stages, stress markers, and metabolic indices seamlessly.</p>
            </td>
            <td style="width: 50%; padding-left: 10px; vertical-align: top;">
              <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&auto=format&fit=crop&q=60" alt="Aura App Dashboard" style="width: 100%; border-radius: 8px; margin-bottom: 12px;" />
              <h3 style="font-size: 18px; font-weight: bold; color: #111827; margin-bottom: 8px;">Intelligent Dashboard</h3>
              <p style="font-size: 14px; color: #6b7280; line-height: 1.5;">Get customized insights delivered directly to your iOS or Android device with actionable wellness plans.</p>
            </td>
          </tr>
        </table>

        <div style="text-align: center; margin: 32px 0;">
          <a data-type="custom-button" href="https://example.com/preorder" style="display: inline-block; background-color: #2563eb; color: #ffffff; border-radius: 6px; padding: 12px 24px; text-decoration: none; font-weight: bold; font-size: 16px; text-align: center;">Pre-order Now</a>
        </div>

        <hr style="border: 0; border-top: 1px solid #e5e7eb; margin: 32px 0;" />
        <div style="text-align: center; font-size: 12px; color: #9ca3af;">
          <p>© 2026 Aura Bio Inc. All rights reserved.</p>
          <p>123 Biotech Parkway, Suite 400, San Francisco, CA</p>
          <p><a href="#" style="color: #3b82f6; text-decoration: underline;">Unsubscribe</a></p>
        </div>
      </div>
    `
  },
  {
    id: '2',
    name: "Biktarvy Patient Guide",
    brand: 'GSI Healthcare',
    country: 'France',
    language: 'French',
    description: 'French educational patient guide template, reproducing the reference design layout.',
    createdBy: 'Chloé Dupont',
    createdDate: '2026-06-28',
    status: 'Approved',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #ffffff; color: #000000;">
        <h1 style="text-align: left; font-size: 36px; font-weight: 900; line-height: 1.1; margin-bottom: 16px;">Pour aujourd’hui,<br/>demain et pour l’avenir</h1>
        
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
          <tr>
            <td style="width: 60%; vertical-align: top; padding-right: 15px;">
              <table style="width: 100%; border: 1px solid #e5e7eb; border-collapse: collapse; margin-bottom: 10px;">
                <tr>
                  <td style="border: 1px solid #e5e7eb; height: 30px;"></td>
                  <td style="border: 1px solid #e5e7eb; height: 30px;"></td>
                  <td style="border: 1px solid #e5e7eb; height: 30px;"></td>
                </tr>
                <tr>
                  <td style="border: 1px solid #e5e7eb; height: 30px;"></td>
                  <td style="border: 1px solid #e5e7eb; height: 30px;"></td>
                  <td style="border: 1px solid #e5e7eb; height: 30px;"></td>
                </tr>
              </table>
              <table style="width: 100%; border: 1px solid #e5e7eb; border-collapse: collapse;">
                <tr>
                  <td style="border: 1px solid #e5e7eb; height: 30px;"></td>
                  <td style="border: 1px solid #e5e7eb; height: 30px;"></td>
                  <td style="border: 1px solid #e5e7eb; height: 30px;"></td>
                </tr>
              </table>
            </td>
            <td style="width: 40%; vertical-align: middle; text-align: center;">
              <img src="https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=200&auto=format&fit=crop&q=60" alt="Patient Guideline Illustration" style="width: 120px; max-width: 100%; border: 1px solid #ff4b5c; border-radius: 4px;" />
            </td>
          </tr>
        </table>

        <div style="margin-bottom: 24px;">
          <span style="background-color: #fca5a5; padding: 2px 8px; border-radius: 12px; font-weight: bold; font-size: 12px; color: #b91c1c; display: inline-block; margin-bottom: 10px;">GSI</span>
          <p style="font-size: 14px; color: #1f2937; line-height: 1.5;">Lorem ipsum dolor sit amet, <strong>TBTY</strong> <em>consectetur adipiscing elit</em>, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad</p>
        </div>

        <h2 style="font-size: 20px; font-weight: 800; text-align: left; color: #111827; margin-bottom: 12px; border-bottom: 2px solid #e5e7eb; padding-bottom: 6px;">BIKTARVY®, un allié de confiance</h2>
        
        <p style="font-size: 14px; color: #1f2937; line-height: 1.5; margin-bottom: 24px;">Lorem ipsum sit , <strong>TBTY</strong> <em>consectetur</em> adipiscing elit, sed do eiusmod tempor incididunt ut labore et aliqua. Ut enim ad</p>

        <table style="width: 100%; border-collapse: collapse; background-color: #60a5fa; color: #ffffff;">
          <tr>
            <td style="width: 40%; padding: 15px; vertical-align: top; background-color: #3b82f6;">
              <div style="background-color: #ffffff; padding: 8px; margin-bottom: 8px; border-radius: 4px; color: #3b82f6; font-size: 12px; font-weight: bold; text-align: center;">Text</div>
              <div style="background-color: #ffffff; padding: 8px; margin-bottom: 8px; border-radius: 4px; color: #3b82f6; font-size: 12px; font-weight: bold; text-align: center;">Text</div>
              <div style="background-color: #ffffff; padding: 8px; border-radius: 4px; color: #3b82f6; font-size: 12px; font-weight: bold; text-align: center;">Text</div>
            </td>
            <td style="width: 60%; padding: 15px; vertical-align: top; background-color: #ebf8ff; color: #2b6cb0;">
              <h4 style="margin: 0 0 8px 0; font-size: 16px; font-weight: bold;">textfgfg</h4>
              <p style="margin: 0 0 8px 0; font-size: 14px;">textfgfg</p>
              <p style="margin: 0; font-size: 12px; color: #c53030;">dsdsdsdgffgfgfg</p>
            </td>
          </tr>
        </table>
      </div>
    `
  },
  {
    id: '3',
    name: 'Weekly Promo Newsletter',
    brand: 'Velo Sports',
    country: 'United States',
    language: 'English',
    description: 'A stylish dark-themed promo card featuring visual callouts, dynamic margins, and footer info.',
    createdBy: 'Marcus Vance',
    createdDate: '2026-06-15',
    status: 'Published',
    html: `
      <div style="font-family: 'Inter', sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background-color: #111827; color: #ffffff; border-radius: 12px;">
        <h1 style="text-align: center; color: #f59e0b; font-size: 36px; font-weight: 800; margin-bottom: 16px;">SUMMER SPECIALS</h1>
        <p style="text-align: center; font-size: 16px; color: #9ca3af; margin-bottom: 32px;">Gear up for the season with our premium carbon frames and apparel. Limited time only!</p>
        
        <div style="background-color: #1f2937; border-radius: 8px; padding: 20px; border: 1px solid #374151; margin-bottom: 24px; text-align: center;">
          <h2 style="font-size: 24px; font-weight: bold; color: #ffffff; margin-bottom: 8px;">Save 25% On Road Bikes</h2>
          <p style="font-size: 14px; color: #9ca3af; margin-bottom: 16px;">Use code SUMMER25 at checkout. Free international shipping on orders over $500.</p>
          <a data-type="custom-button" href="https://example.com/promo" style="display: inline-block; background-color: #f59e0b; color: #111827; border-radius: 9999px; padding: 10px 24px; text-decoration: none; font-weight: bold; font-size: 14px; text-align: center;">Shop the Sale</a>
        </div>

        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="width: 33.3%; text-align: center; padding: 8px;">
              <img src="https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=150&auto=format&fit=crop&q=60" alt="Accessory 1" style="width: 100%; border-radius: 6px; margin-bottom: 8px;" />
              <div style="font-size: 12px; font-weight: bold;">Helmets</div>
            </td>
            <td style="width: 33.3%; text-align: center; padding: 8px;">
              <img src="https://images.unsplash.com/photo-1541625602330-2277a4c46182?w=150&auto=format&fit=crop&q=60" alt="Accessory 2" style="width: 100%; border-radius: 6px; margin-bottom: 8px;" />
              <div style="font-size: 12px; font-weight: bold;">Pedals</div>
            </td>
            <td style="width: 33.3%; text-align: center; padding: 8px;">
              <img src="https://images.unsplash.com/photo-1517649763962-0c623066013b?w=150&auto=format&fit=crop&q=60" alt="Accessory 3" style="width: 100%; border-radius: 6px; margin-bottom: 8px;" />
              <div style="font-size: 12px; font-weight: bold;">Wearables</div>
            </td>
          </tr>
        </table>

        <div style="text-align: center; font-size: 11px; color: #6b7280; margin-top: 32px; border-top: 1px solid #374151; padding-top: 16px;">
          <p>© 2026 Velo Sports Group. 44 Velodrome Drive, Portland, OR</p>
          <p>Unsubscribe | View in Browser</p>
        </div>
      </div>
    `
  }
];

const initialState: EditorState = {
  modules: defaultModules,
  activeModuleId: null,
  canvasWidth: '600px',
  globalSettings: {
    emailWidth: 600,
    backgroundColor: '#ffffff',
    defaultFont: 'Arial',
    defaultFontSize: 16,
    defaultFontColor: '#000000',
  },
  pageProperties: {
    title: 'Test Email Template',
    language: 'en',
    brand: 'Default Brand',
    theme: 'Light',
  },
  selectedNodeProperties: {
    type: null,
  },
};

const editorSlice = createSlice({
  name: 'editor',
  initialState,
  reducers: {
    addModule: (state, action: PayloadAction<Omit<Module, 'id' | 'createdBy' | 'createdDate' | 'html' | 'status'>>) => {
      const newId = String(state.modules.length + 1);
      const newModule: Module = {
        ...action.payload,
        id: newId,
        createdBy: 'System User',
        createdDate: new Date().toISOString().split('T')[0],
        status: 'Draft',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #ffffff;">
            <h1 style="text-align: center; color: #111827; margin-bottom: 12px;">Welcome to ${action.payload.name}</h1>
            <p style="text-align: center; color: #4b5563; line-height: 1.6;">Start editing this module by dragging elements or layout columns from the Format panel on the left.</p>
          </div>
        `,
      };
      state.modules.push(newModule);
    },
    setActiveModuleId: (state, action: PayloadAction<string | null>) => {
      state.activeModuleId = action.payload;
      // When setting active module, let's load its properties if it exists
      const mod = state.modules.find(m => m.id === action.payload);
      if (mod) {
        state.pageProperties = {
          title: mod.name,
          language: mod.language || 'en',
          brand: mod.brand || 'Default Brand',
          theme: 'Light',
        };
      }
    },
    updateModuleContent: (state, action: PayloadAction<{ id: string; html: string }>) => {
      const mod = state.modules.find(m => m.id === action.payload.id);
      if (mod) {
        mod.html = action.payload.html;
      }
    },
    updateModuleMeta: (
      state,
      action: PayloadAction<{
        id: string;
        name: string;
        brand: string;
        country: string;
        language: string;
        description: string;
        status?: 'Draft' | 'Approved' | 'Published';
      }>
    ) => {
      const mod = state.modules.find(m => m.id === action.payload.id);
      if (mod) {
        mod.name = action.payload.name;
        mod.brand = action.payload.brand;
        mod.country = action.payload.country;
        mod.language = action.payload.language;
        mod.description = action.payload.description;
        if (action.payload.status) {
          mod.status = action.payload.status;
        }
      }
    },
    updateGlobalSettings: (state, action: PayloadAction<Partial<GlobalSettings>>) => {
      state.globalSettings = {
        ...state.globalSettings,
        ...action.payload,
      };
      if (action.payload.emailWidth) {
        state.canvasWidth = `${action.payload.emailWidth}px`;
      }
    },
    updatePageProperties: (state, action: PayloadAction<Partial<PageProperties>>) => {
      state.pageProperties = {
        ...state.pageProperties,
        ...action.payload,
      };
      // Keep module name in sync with page title if editing active
      if (state.activeModuleId) {
        const mod = state.modules.find(m => m.id === state.activeModuleId);
        if (mod) {
          if (action.payload.title) mod.name = action.payload.title;
          if (action.payload.brand) mod.brand = action.payload.brand;
          if (action.payload.language) mod.language = action.payload.language;
        }
      }
    },
    setCanvasWidth: (state, action: PayloadAction<string>) => {
      state.canvasWidth = action.payload;
    },
    setSelectedNodeProperties: (state, action: PayloadAction<SelectedNodeProperties>) => {
      state.selectedNodeProperties = action.payload;
    },
  },
});

export const {
  addModule,
  setActiveModuleId,
  updateModuleContent,
  updateModuleMeta,
  updateGlobalSettings,
  updatePageProperties,
  setCanvasWidth,
  setSelectedNodeProperties,
} = editorSlice.actions;

export default editorSlice.reducer;
