# How to use Overrides

If you want to manually override or add new tech, use the `overrides.json` file.

### Structure

The overrides file has the same structure as `data.json`: 
- Each civ has its own object.
- Each civ has one two-dimensional array per tab.
- Each array inside a tab array represents an age.

```json
"greek": {
    "military": [ ["Age 1"], ["Age 2"], ["Age 3"], ["Age 4"] ],
    "economy":  [ [], [], [], [] ],
    "utility":  [ [], [], [], [] ]
}
```

###  Data

When overriding data, the `build_data.js` script checks for an existing tech by comparing the `tech` attribute between the overrides and the original data. This attribute is **required**.

If the tech already exists, the attributes from the override replace the ones in the original. All unspecified attributes remain the same so you can skip everything you don't want to change. Arrays are fully overriden if specified.

If the tech doesn't already exists, it's added as-is, so you should specify all attributes.

#### Unit example

```json
{
    "tech":"GrE_GreekUnitHoplite1",
    "title":"Hoplite",
    "type":"Infantry",
    "description":"Good all-around armored warrior",
    "icon":"Art/UserInterface/Icons/techs/c01/c01_military_techtree/c01_unithoplite_Normal_ua.webp",
    "iconHover":"Art/UserInterface/Icons/Units/Hoplite64_ua.webp",
    "position":{
        "row":4,
        "col":2
    },
    "cost":{
        "food":40,
        "wood":0,
        "gold":40,
        "stone":0,
        "pop":0,
        "time":0
    },
    "stats":{
        "MaxHitpoints":340,
        "DamageHand":13,
        "DamageBonusAbstractCavalry":"x1.5",
        "ArmorRanged":0.2,
        "ArmorSiege":0.5,
        "LOS":20,
        "MaxVelocity":6,
        "TrainPoints":"15s"
    }
}
```

#### Upgrade example

```json
{
    "tech":"TechMeleeAttack3",
    "title":"Damascus Steel",
    "description":"Increases melee damage for all Military units.",
    "icon":"Art/UserInterface/Icons/techs/civshared/c00_buildingtechdamascussteel_Normal_ua.webp",
    "iconHover":"Art/UserInterface/Icons/Techs/TechInfAttack3_ua.webp",
    "position":{
        "row":4,
        "col":6
    },
    "cost":{
        "food":0,
        "wood":600,
        "gold":600,
        "stone":300,
        "pop":0,
        "time":100
    },
    "upgrades":[
        {
            "text":"+20% Melee-Infantry Damage",
            "positive":true
        },
        {
            "text":"+20% Melee-Cavalry Damage",
            "positive":true
        }
    ]
}
```

### Age overrides

If a tech needs to be moved to another age, you'll have to use `ageOverrides.json`.

In the example below, "Rigorous Training" is moved to age 3:
```json
{
    "PersiaTechBarracksUnlock1": 3
}
```

If you want to also override any attribute such as the position, proceed the same way as usual with `overrides.json` like the moved tech was in the desired age. Taking the example above, to override the position of "Rigorous Training", we would have to set it in the third array of the "Utility" tab.
