import { DataSource } from 'typeorm';

export async function seedCategoryTemplates(dataSource: DataSource) {
  await dataSource.query('BEGIN');

  try {
    // Desk Category Template
    await dataSource.query(
      `INSERT INTO category_templates (id, "categoryId", "inputFields", "inventoryModel", "pricingModel", "terms", "createdAt", "updatedAt")
       VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW())
       ON CONFLICT ("categoryId") DO NOTHING`,
      [
        'desk-template-id',
        'desk-category-id',
        JSON.stringify([
          {
            name: 'deskType',
            type: 'select',
            label: 'Desk Type',
            required: true,
            options: ['fixed_desk', 'hot_desk', 'standing_desk', 'executive_desk'],
          },
          {
            name: 'hasMonitor',
            type: 'checkbox',
            label: 'Includes Monitor',
            required: false,
          },
          {
            name: 'hasPhone',
            type: 'checkbox',
            label: 'Includes Phone',
            required: false,
          },
          {
            name: 'capacity',
            type: 'number',
            label: 'Capacity (people)',
            required: true,
            validation: { min: 1, max: 10 },
          },
          {
            name: 'amenities',
            type: 'multiselect',
            label: 'Amenities',
            required: false,
            options: ['wifi', 'power_outlet', 'ethernet', 'whiteboard', 'printer', 'coffee'],
          },
          {
            name: 'floor',
            type: 'number',
            label: 'Floor',
            required: true,
            validation: { min: 1 },
          },
          {
            name: 'description',
            type: 'textarea',
            label: 'Description',
            required: false,
          },
        ]),
        'time_slot',
        JSON.stringify({
          type: 'hourly',
          basePrice: 500,
        }),
        JSON.stringify({
          cancellationPolicy: 'Free cancellation up to 24 hours before booking time',
          rules: [
            'Minimum booking: 30 minutes',
            'Maximum booking: 8 hours',
            'Quiet hours required',
            'Clean desk after use',
          ],
        }),
      ],
    );

    // Parking Category Template
    await dataSource.query(
      `INSERT INTO category_templates (id, "categoryId", "inputFields", "inventoryModel", "pricingModel", "terms", "createdAt", "updatedAt")
       VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW())
       ON CONFLICT ("categoryId") DO NOTHING`,
      [
        'parking-template-id',
        'parking-category-id',
        JSON.stringify([
          {
            name: 'parkingType',
            type: 'select',
            label: 'Parking Type',
            required: true,
            options: ['covered', 'open_air', 'underground', 'ev_charging'],
          },
          {
            name: 'vehicleSize',
            type: 'select',
            label: 'Vehicle Size',
            required: true,
            options: ['compact', 'sedan', 'suv', 'van', 'motorcycle'],
          },
          {
            name: 'hasEVCharging',
            type: 'checkbox',
            label: 'EV Charging Available',
            required: false,
          },
          {
            name: 'isCovered',
            type: 'checkbox',
            label: 'Covered Parking',
            required: false,
          },
          {
            name: 'securityLevel',
            type: 'select',
            label: 'Security Level',
            required: false,
            options: ['basic', 'cctv', 'guarded', 'secure'],
          },
          {
            name: 'accessMethod',
            type: 'select',
            label: 'Access Method',
            required: true,
            options: ['gate_card', 'ticket', 'app', 'keypad'],
          },
          {
            name: 'heightLimit',
            type: 'number',
            label: 'Height Limit (cm)',
            required: false,
            validation: { min: 150, max: 400 },
          },
        ]),
        'time_slot',
        JSON.stringify({
          type: 'hourly',
          basePrice: 300,
        }),
        JSON.stringify({
          cancellationPolicy: 'Free cancellation up to 1 hour before start time',
          rules: [
            'Minimum booking: 1 hour',
            'Maximum booking: 24 hours',
            'Vehicle must fit within space',
            'Take ticket/receipt with you',
          ],
        }),
      ],
    );

    // Storage Category Template
    await dataSource.query(
      `INSERT INTO category_templates (id, "categoryId", "inputFields", "inventoryModel", "pricingModel", "terms", "createdAt", "updatedAt")
       VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW())
       ON CONFLICT ("categoryId") DO NOTHING`,
      [
        'storage-template-id',
        'storage-category-id',
        JSON.stringify([
          {
            name: 'storageType',
            type: 'select',
            label: 'Storage Type',
            required: true,
            options: ['locker', 'shelf', 'room', 'warehouse_space'],
          },
          {
            name: 'dimensions',
            type: 'select',
            label: 'Size',
            required: true,
            options: ['small', 'medium', 'large', 'extra_large'],
          },
          {
            name: 'isClimateControlled',
            type: 'checkbox',
            label: 'Climate Controlled',
            required: false,
          },
          {
            name: 'isSecure',
            type: 'checkbox',
            label: 'Secure Storage',
            required: false,
          },
          {
            name: 'accessHours',
            type: 'select',
            label: 'Access Hours',
            required: true,
            options: ['24_7', 'business_hours', 'restricted'],
          },
          {
            name: 'duration',
            type: 'select',
            label: 'Rental Duration',
            required: true,
            options: ['daily', 'weekly', 'monthly'],
          },
          {
            name: 'prohibitedItems',
            type: 'multiselect',
            label: 'Prohibited Items',
            required: false,
            options: ['hazardous', 'perishable', 'illegal', 'valuable'],
          },
        ]),
        'quantity',
        JSON.stringify({
          type: 'daily',
          basePrice: 1000,
        }),
        JSON.stringify({
          cancellationPolicy: '30-day notice required for contract termination',
          rules: [
            'Minimum rental period: 7 days',
            'Insurance required for valuable items',
            'Label all stored items',
            'No access to other storage units',
          ],
        }),
      ],
    );

    // Ghost Kitchen Category Template
    await dataSource.query(
      `INSERT INTO category_templates (id, "categoryId", "inputFields", "approvalWorkflow", "inventoryModel", "pricingModel", "terms", "createdAt", "updatedAt")
       VALUES ($1, $2, $3, $4, $5, $6, $7, NOW(), NOW())
       ON CONFLICT ("categoryId") DO NOTHING`,
      [
        'kitchen-template-id',
        'kitchen-category-id',
        JSON.stringify([
          {
            name: 'kitchenType',
            type: 'select',
            label: 'Kitchen Type',
            required: true,
            options: ['prep_kitchen', 'cooking_kitchen', 'bakery', 'shared_kitchen'],
          },
          {
            name: 'equipment',
            type: 'multiselect',
            label: 'Equipment Available',
            required: true,
            options: [
              'stove',
              'oven',
              'microwave',
              'refrigerator',
              'freezer',
              'dishwasher',
              'food_processor',
              'mixer',
              'fryer',
              'grill',
            ],
          },
          {
            name: 'squareFootage',
            type: 'number',
            label: 'Square Footage',
            required: true,
            validation: { min: 50, max: 5000 },
          },
          {
            name: 'hasExhaust',
            type: 'checkbox',
            label: 'Exhaust Hood',
            required: false,
          },
          {
            name: 'hasSink',
            type: 'checkbox',
            label: 'Hand Washing Sink',
            required: false,
          },
          {
            name: 'healthCertified',
            type: 'checkbox',
            label: 'Health Department Certified',
            required: true,
          },
          {
            name: 'maxCooks',
            type: 'number',
            label: 'Maximum Cooks',
            required: true,
            validation: { min: 1, max: 10 },
          },
          {
            name: 'cuisineTypes',
            type: 'multiselect',
            label: 'Allowed Cuisine Types',
            required: false,
            options: ['any', 'japanese', 'western', 'chinese', 'bakery', 'dessert'],
          },
        ]),
        JSON.stringify([
          { step: 1, role: 'admin', autoApprove: false },
        ]),
        'time_slot',
        JSON.stringify({
          type: 'hourly',
          basePrice: 2000,
        }),
        JSON.stringify({
          cancellationPolicy: '48-hour notice required for cancellation',
          rules: [
            'Minimum booking: 2 hours',
            'Health and safety inspection required',
            'Clean kitchen after use',
            'Proper food handling required',
            'Waste disposal in designated areas',
            'No overnight storage of food',
          ],
        }),
      ],
    );

    await dataSource.query('COMMIT');
    console.log('✅ Category templates seeded successfully');
  } catch (error) {
    await dataSource.query('ROLLBACK');
    console.error('❌ Category templates seed failed:', error);
    throw error;
  }
}
