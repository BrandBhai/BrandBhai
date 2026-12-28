{
const WHATSAPP = "923452657571";
const HELLO = "Hello BrandBhai! I want to talk about my business.";

// photo card: photo, type of business, post headline (social media feed only), light text
const TILES=[
 ['barber','Barber','Walk in today',1],['sweets','Sweet shop','Fresh mithai today',1],['kiryana','Kiryana store','Now on WhatsApp',1],['dhaba','Restaurant','Open till late',1],
 ['boutique','Boutique','New collection',1],['school','School','Admissions open',1],['framing','Frame shop','Made to order',1],['cook','Food stall','Fresh and hot',1],['icecream','General store','Cold ice cream',1],['corner','Corner shop','Open till 12',1],['tailor','Tailor','Eid orders open',1],['dryfruit','Dry fruit shop','Gift boxes ready',1],
 ['bangles','Bangles shop','Wedding season',1],['spice','Dry fruit and spices','Fresh stock today',1],['stall','Food stall','Breakfast is ready',1],['juice','Juice shop','Fresh juice',1],
 ['chaiwala','Cafe','Chai is ready',1],['builder','Construction','New project',1],['lawn','Clothing store','New collection',1],['clinic','Clinic','Book a visit',0],['home2','Real estate','Now on sale',1],['dumbbell','Gym','Join today',1],['grocery','Grocery store','We deliver',1],['mithai','Sweet shop','Fresh today',1]];
// what a customer would message each shop
const ASK={chaiwala:'Do you deliver chai?',builder:'Can you build my house?',lawn:'Do you have this in medium?',clinic:'Is the doctor in today?',school:'Are admissions open?',home2:'Can I visit this house?',dumbbell:'What are your timings?'};
const LQ={"mphone": "UklGRmIAAABXRUJQVlA4IFYAAADwAQCdASoMAAwAA4BaJbACdADp8n2X0AAA/owOQEqqyzpmZYGUqXCsHEiC7h2c9lPZ50CWwDv51uw3+3GdP0l75TECPeSuCGBPmGfI873mRdkSugAAAA==", "mpaper": "UklGRmAAAABXRUJQVlA4IFQAAAAwAgCdASoMAAwAA4BaJbACdLoAAfuZvqNIAAD+7g/36qpopRj2oMQHlqG0NeSOYs79GN4yYvWMt8dEPg/88iCp3JPqgyFEq4WdOlqT1bSfXZNXAAA=", "minsta": "UklGRmQAAABXRUJQVlA4IFgAAADwAQCdASoMAAwAA4BaJaACdAD7ih1TQIAA/vNjZd415PWf4wkBXwgPJ0yc5jGnhBZ0cAdNXyyHqmwFrld/FQ6vfZ548UdsX9U2j3VTPW5z2uHDUSMrYAAA", "tote": "UklGRmAAAABXRUJQVlA4IFQAAABQAgCdASoMAA8AA4BaJbACdH8AE51LbRwP3gAA/uuFcecgTcFp+FMAfw6I0xCcMfuZqY0d2xmNIdft35S0pW84DJQ68QQ9DQh17ttP22A688mYIAA=", "card": "UklGRlAAAABXRUJQVlA4IEQAAADQAQCdASoMAA8AA4BaJZQC7ACGVCWzyAD8U4o1Z/M2Rpa4jCkibqn4alS4J1PiJiBCbB5x20UauTnoH2SrYMirt2QAAA==", "cups": "UklGRlIAAABXRUJQVlA4IEYAAADwAQCdASoMAA8AA4BaJQBOj+ADAb9sIAAA/vd4yX5XRoZ7hQFoNHIJgWUrzcvPF/m+WntTan1LIV5Z0k6/4NMLQUNurwAA", "kiryana": "UklGRmIAAABXRUJQVlA4IFYAAADwAQCdASoMABAAA4BaJYwCdAEOfvK9AAAA/u9TU1IXWXcz+t2sgncVQNb6Xd4uEgmFs16ijPU6JWpt2q3uBMLRuBNFi4vG6hO5d+ef+jeIQ9DpaXgAAA==", "clothw": "UklGRoIAAABXRUJQVlA4IHYAAAAwAgCdASoQAAsAA4BaJbACdAEVp4bIy1qYAAD+csQOncdse2Y2k/dSlpktraOI8zX0Y9pVMY1afS6t9ASRZdng83eyPSO64uhAFST2DkzxBzItAjL8iqmD3moox+Jb/XzRcpm4Bg4zGnkwNWd6nF403Xa+aAAA", "barber": "UklGRmoAAABXRUJQVlA4IF4AAADwAQCdASoMABAAA4BaJQBOgCFlPOYuAgAA/qFRYdf7lk9mUjHw4NoEjhjvIxovsIu+JzG9+8yLvaLPXkYG02mvAy5ELVP0vH9Z8PxUxwJSgpINoCQYNhl1sgpKmAAA", "dhaba": "UklGRmYAAABXRUJQVlA4IFoAAAAQAgCdASoMABAAA4BaJZQCdAELY8OL1tyAAP717yyuwhvtk5GScwr04ANyFpB7gaU6UT0QUyb9l3WQ42evVs31SS6Ch4LBCf/r4PtQF5BSc6lAKLVhVgGAAAA=", "sweets": "UklGRnQAAABXRUJQVlA4IGgAAAAQAgCdASoMABAAA4BaJbACdAYw7nTctlAAAP7b2VSMfDjwrcJYVru9B/UfclvrniE1FYMcsEMn+7jmd76QUBs1IDLuj06OKd/IdoQt02qem8W6YTDnQiTrlAwBvMtcPstV+63LbswAAA==", "tailor": "UklGRngAAABXRUJQVlA4IGwAAADQAQCdASoMABAAA4BaJbACdAClJHuIAAD+h+1sFlNBuhNMFtwlTR8tPf/LRCr2EN1OuMLasAYbDh8kipZ/43Qv6wIyVrAJVK++G4etXtg3kwNsdqiGIatKDJD4LN3TXOiDorzvxDdgF2mWAAA=", "dryfruit": "UklGRmAAAABXRUJQVlA4IFQAAAAQAgCdASoMABAAA4BaJQBOgB6KBW8ybEGAAPar77POq+vJ+vMt32FfHhWtloml+tVCciJPthdjOVPUzjbe0/6u8cUHlcFK25/OmSeBBblOIwD9XAA=", "boutique": "UklGRnYAAABXRUJQVlA4IGoAAAAwAgCdASoMABAAA4BaJaACdAEPR5r+eNvhAAD+4Kc5tWLQ/kW+tfPlSgx8MBaUZ3t3Lu+FboqoL5VvQEjirKf0bp3HMg6dddghpXa2Yir3M3XEbBjoRQM1hZc8Y7ql6DwhGxmG4uPJvAAA", "bangles": "UklGRmQAAABXRUJQVlA4IFgAAACQAQCdASoMABAAA4BaJbACdADWGfAA/thRXogjtIfi++dM6x4feIQvAlMfYwzHhupSK9OlEXxfg/bojKc5I7kvgnDbfbWKIgJ+nCzrbXcz9si3SffiAAAA", "spice": "UklGRmwAAABXRUJQVlA4IGAAAACQAgCdASoMABAAA4BaJZACdAYvD2cPzv9qcUslgADh9OhLzCGY/MQjcnGZ9xze9j/KqdnmrCoVQAanqEkdZfNLmTkbHvGl7xX3g0U6x5pKJvpE3UZGIw3R1hN08l3T4AA=", "stall": "UklGRnYAAABXRUJQVlA4IGoAAAAQAgCdASoMABAAA4BaJQBdgBu2QkF0BTBgAP7SAJLDEIhzcbMrFVC4+g1yherlgqR5oFc4A9RuOAV+EOJeLz8h/9RdpNxCjZtW24bQVA3nD0ZbcG/fmyvBYRKbyrMAjcxnFZCiJKBMgAAA", "juice": "UklGRmQAAABXRUJQVlA4IFgAAABQAgCdASoMABAAA4BaJZACdAD0sd4ximk42YAA/u0Md1KeHL+hHiR1AQZBwLd1KkK8POOR72XrkKCYZcxXRgyr7V+dbXeNbJwOjdLC38daRD6FEEneOAAA", "school": "UklGRmAAAABXRUJQVlA4IFQAAAAQAgCdASoMABAAA4BaJZQC7AELz+EidUgAAP71RwT3eFZgXH8nX3C57YnqWHEi6MS7Jv7yCHJz2R+0sg2Nt0ZzcoifxIqppsBFX0FdAnLfRgAAAAA=", "grocery": "UklGRmYAAABXRUJQVlA4IFoAAAAwAgCdASoMABAAA4BaJZgCsIExGZKY3BTNwAD9/PDq8IkMDrx5K6bPPUZD41L6KdsNH/mF18BRWU7cSa9tm29afp6XwdCigQw9qDiHUaGzMiCXqObowiYAAAA=", "garments": "UklGRm4AAABXRUJQVlA4IGIAAAAQAgCdASoMABAAA4BaJbACdADdjK2iRYoAAPhfr3qEr8dqm4FqZHHJO2D0RHPrpjV7vZtHBid7HEQp8ZENP6Wo6RK1cWwI7+4DrjvOX91y7LcE8SwwnbPzOdgXZV60TlAAAA==", "barber2": "UklGRmQAAABXRUJQVlA4IFgAAACwAQCdASoMABAAA4BaJZgCdADaMwAAAP6mmeLy3vCFr6+soBL7Yz2bpbJWYRqjezDtjz1fBcas5emfF8x8IdueDLz1pJ3QXs+Dr0hvu19EwevrnMgBYwAA", "karahi": "UklGRmwAAABXRUJQVlA4IGAAAAAwAgCdASoMABAAA4BaJYwAD46xaRrzeCRAAAD+0m08xQKSx0C9gtWQJ84yUgz5Km/FtSf77B0hoK9CK7m3Xxa4oT8t9F/JcPyQRi7g05Eqr3zEyaBs3Yig+oeBv3wAAAA=", "mithai": "UklGRmIAAABXRUJQVlA4IFYAAACwAQCdASoMABAAA4BaJbACdADWm6bAAOAo9AgWvo5yOtMauOWO3nfrrmN9VU/935gWrh+q9VcybfmmDI/AgN/r8pu22qzpa+HkZvkRxORdr9XoUsDQAA==", "sewing": "UklGRnwAAABXRUJQVlA4IHAAAAAwAgCdASoMABAAA4BaJbACdAECuz6GDyCaAAD+9dNA4rhOJ2rpO8fWbL8ned6P6FTM3m0cH9GC5+vp7avHWID0/+nbi4JxkZ+76pPhKNq2ZVsB0dQU6H/S9h290RlpnAYlYc/kitlU1aDQMhPUAAAA", "school2": "UklGRlwAAABXRUJQVlA4IFAAAADwAQCdASoMABAAA4BaJQBOgBwto+7X8AAAzaSe8hEO8zp2OY2ckpB6TrV+nkszSJBtXZxFjJw5Z9cmp0TMLQYRzmKKsi58jYW5eItAT6UoAA==", "framing": "UklGRmoAAABXRUJQVlA4IF4AAAAwAgCdASoMABAAA4BaJaACdAYvNbLHbCILSAD+8QzT1+Ye71zowTAtIBlrwT53I325bfBJh2AEc/TCvPTzYXakxUVts1+/IYbu7Wgqx14a+vHvcHVIYTdsQHjPDwAA", "cook": "UklGRm4AAABXRUJQVlA4IGIAAAAQAgCdASoMABAAA4BaJYgCdAD1cgk8Jy8AAOJnoq+EmIvs9WwkDCoiRL3jbQiBumbt6K9ZaXpIzUjgrnkj7WiByqCWNQ19ukxi4CC95v+h3Qx0dl0Uy70WYVqeQApeHAAAAA==", "icecream": "UklGRnAAAABXRUJQVlA4IGQAAAAQAgCdASoMABAAA4BaJbACdAEf3YYaxD/8AP7eH5GPCrzx5KTA9YHQHZnCDrmuoCtXvstkoWCW3sXPx/9rd1O8hxFCC0DrAR2veDsQM54Vj+m3EgPd7TGMKcc2hXkkZ2YCjgAA", "corner": "UklGRnQAAABXRUJQVlA4IGgAAADwAQCdASoMABAAA4BaJbACdAEQJAxEigAA/p+oTrT5l/CxE01hnOD2D1pHsG+/On9fQiij6m5wUJ7r4H+uIZHiLJP4uKDepGeN9HF7lnf8hGUmmJKn+esVxXZhyGicBtM9MCCyurgAAA==", "paratha": "UklGRmwAAABXRUJQVlA4IGAAAACwAQCdASoMABAAA4BaJYwCw7DYp0IAAP7zQIlfm6m8LPm0Us0H/UNQeHjde0jhxLXVvBE+lEblocbABDnIcXgObDvwgfWNOkwfPauOJxHxVh88N3WW0BQolLd6waQAAAA=", "fruit": "UklGRmoAAABXRUJQVlA4IF4AAAAwAgCdASoMABAAA4BaJbACdAEQT8zjBQunAAD+wbgHG90BWiL91bi81n/h8ujsfX0s1oq7EDTtcpUvSrEeaSKpFkT2f/9ypo3n8JufxKPRNeWCxHJLrb5BQ0B/7oAA", "pottery": "UklGRmgAAABXRUJQVlA4IFwAAAAQAgCdASoMABAAA4BaJbACdAEPAfoLcjUAAP7zRUIgbki9R6LOn43h4Q89k53lNM3QkCaK3kpg3Th7n8RbLfLwxBrvqnshRVIMI0O6wWIIAwFe8BVxeZ3jQEwAAA==", "shoes": "UklGRmIAAABXRUJQVlA4IFYAAAAQAgCdASoMABAAA4BaJQBOgMXD5rDAl72AAP54/leS3nWLGc4r7op7Oqi5sKp3gNKv/6RxJ8RsDj4LbXVg/KmIkHxPmpCTKMMh4RyuWZQ+EEWQg/VAAA==", "orders": "UklGRm4AAABXRUJQVlA4IGIAAAAQAgCdASoMABAAA4BaJbACdAD5i4KuIUwAAP4drQOaMLym7b4kQvUri+62P6j4zHb702kh3LxGFdz7U536zZGohb7ru8XcZVUj97cJEf166v5QnL48OU1i34eUlbs1Sx1AAA==", "notebook": "UklGRl4AAABXRUJQVlA4IFIAAAAQAgCdASoMAAwAA4BaJZQCdADhaBZiqoAAAP7Qp0RI2iOPiLU7/ZtfN+eDmAXzVcHrYH438er2hLfdoUyxoDJaD7pq20r/HfZEL4tyiQUuY0AA", "demo": "UklGRmgAAABXRUJQVlA4IFwAAAAwAgCdASoMAAwAA4BaJbACdAYtzj8T6I9PIAD+0rUisK2QlkT4DFCVMM9VTzN1cXjPg3a+mzag2e9z7ZttGP40LqgFlnai+PzThzd15a+JZzJc0QjbId9ASIAAAA==", "crowd": "UklGRlgAAABXRUJQVlA4IEwAAADwAQCdASoMAAwAA4BaJYgCdADaQaiduAAA/r6JTW617c4/904hvDwMab5LyXmd1N7J9glkj8MxuDDRfCptI/lt4JjbBShWWBWlM5AA", "phone": "UklGRmoAAABXRUJQVlA4IF4AAAAwAgCdASoMAAwAA4BaJagC7H8Agni3saQ+AAD8i1qXe42j8FGeYZvux3VGI/j3wXOQnmUf8n9Dvj6RDvMnlPk12bZPNbxxumlBRWHZA8fd1CrdcOMGIRumYEgX0AAA", "degh": "UklGRlQAAABXRUJQVlA4IEgAAAAwAgCdASoMAAwAA4BaJQBOgCPz6/N3csnQAAD+9t/Rp4v0jLRc51Xzl536FoCWIDXhq9AX6i1JpXKi5c9ZojDN4WKntTicAAA=", "band1": "UklGRmYAAABXRUJQVlA4IFoAAAAQAgCdASoMAAwAA4BaJZACdAYtfknGf/AAAP7BqzHcrlKBuXFpRk8ml7pylZ7KVOVzbeUZTpYEy3xE/vAqw9now3jcn4FAKAQLlCeWOde9cN6vfdHOqmiAAAA=", "band2": "UklGRlwAAABXRUJQVlA4IFAAAAAQAgCdASoMAAwAA4BaJZACdH8AE4yo3y8AAPkzt5yqe+tBcLDVmrFfpQj3VO7Ffdey6xVL7ekvt3DRiVN5eE/lJVLzrxzDkcu/zxb+CoAAAA==", "band3": "UklGRl4AAABXRUJQVlA4IFIAAAAQAgCdASoMAAwAA4BaJZAC7ADdKJVZ/roAAPlN8bG2azwcR08WR+2/iC+epQwMW7g3zCZaADRvI04MSGrm8/epT2tJ87U3M7GgiF38lEsUQAAA", "kebab": "UklGRmoAAABXRUJQVlA4IF4AAAAQAgCdASoMABAAA4BaJYwCdAD0jCuqdGAAAP3Fm1yLokWYvifCgT+rzHOr+Vt8nSQLgRi16zGnqtGCPV5T49pvtrM7TLUaex8Vph2E/5VAW1ZyxGxh4+4EXk0HhwAA", "chaiglass": "UklGRnYAAABXRUJQVlA4IGoAAAAwAgCdASoMABAAA4BaJZQCdAECpsrzqulmUAD9v8EMk1iheVsF+Esxu0Rt3FuF8KWk2qqlDhYfoR7i4XRDtvby+wba1qWRKBSJc65lR5JEoNW7WinfOBZ92La/nNniunNYXcEhh7TYKgAA", "suit": "UklGRmgAAABXRUJQVlA4IFwAAAAQAgCdASoMABAAA4BaJagCdAD5hz6t7J2gAP3AFUOJPk/5T9p4BkWjsjpb/ZBsBhmh5rdN92AVtHnFzhdSzJHkNn6rthE8QxFHAk8/mhfn7q/qOWzegdCmguAAAA==", "villa": "UklGRmQAAABXRUJQVlA4IFgAAADwAQCdASoMABAAA4BaJZACdAELQW/3zQAA/eOqRZKGxff0yu2LgkNqrackNcycUtBvac6rHn+8eUzeinkYtnD5f+ukJZ1a8gmwnBbc7sDJGIZ3lDnd+yAA", "site": "UklGRlgAAABXRUJQVlA4IEwAAACQAQCdASoMABAAA4BaJZwAAlg/FAAA/soxsJ7mO2HXz7grFs+KNsTz1WwZSTMIp6b01fk21Ik5aqJ83+L1WGhKDY/Hhqn5R6/SQQgA", "doctor": "UklGRkYAAABXRUJQVlA4IDoAAADQAQCdASoMABAAA4BaJZwAAu19g3w6AAD+88linGxQlItE91z5qyRBoNY8AZCEsgkC7YDUzzEyfAAA", "gym": "UklGRmAAAABXRUJQVlA4IFQAAAAQAgCdASoMABAAA4BaJZwAAsWO/s9HgWxAAP6smtlEMNXV1REo2mDTlDBQLOvmY8WjDKZ3ChBOdxTC7ZROaUbWteP7lVNxH0sjfqEwRUN0CSz4AAA=", "office": "UklGRnAAAABXRUJQVlA4IGQAAAAwAgCdASoMABAAA4BaJYgCw7DdrpS3w16nMAD+4AgDf2Pd2Jc5OERur7KziMUN47MeakcRxBB39vKvUEdm1npcsjWlLlRmdqRrElQO7jVVoXW3brRfSdWHRCCdC3AAb05iSAAA", "hunza": "UklGRnAAAABXRUJQVlA4IGQAAADQAQCdASoMABAAA4BaJaACdADczu414AD+5ufUFEBkUF9N08OysngTd3Elg4Cj9mdnvhIPMPTMdTYFRR2pLJPnLHlVBmI6NJEdGZ46xJknSpX75+xxvrDznB0cV2PZIJ062gAA", "port": "UklGRmgAAABXRUJQVlA4IFwAAADwAQCdASoMABAAA4BaJZQAD5XQz0K0YYgA/vCL3JssWEPQ0tKwSnar2eT+b1H9CkAZMUG/dTw7MZOpS8u7mIHmlzqazqv7mrcVf4QYNassLIGY85DqEpLK+F5oAA==", "startup": "UklGRmAAAABXRUJQVlA4IFQAAADwAQCdASoMABAAA4BaJYwCw7EOjkqtzZAA/uuB/OfU/skAOvPPDbxEmuII6/yWC2qDykp2qdeMht6w/TsiM+sN6rGH7Tn8ayO+0GnBaJLJJhTAAAA=", "chaiwala": "UklGRmgAAABXRUJQVlA4IFwAAABQAgCdASoMABAAA4BaJYwCdAELY9WPeB/lyAAA/vWCQyVNFMt3BHe/Wx7cA3xxT2cXDjPV8trnD7jw08F85b8BioblWEgxh2Ht5vGBRRhId/6OZlykYwJgCiAAAA==", "builder": "UklGRmIAAABXRUJQVlA4IFYAAAAQAgCdASoMABAAA4BaJbACdADz6TkfxAiAAP7uGW+e0q6dzRdqsQo88uhcbH++uYTQXiS/qzopHolUGnQ15enhXAZcrquGPwSd1OiO1H03/UARcEQAAA==", "lawn": "UklGRmgAAABXRUJQVlA4IFwAAADQAQCdASoMABAAA4BaJbACdADZieskgAD+yhx0KLd0FJds04hrfTUBM/uIofQ/C1TPmMolV9Vye7U/ONCF0I2fdAk9Mf42dk9mLAYTzlIQNUuD7xgNmNfiaogAAA==", "clinic": "UklGRkgAAABXRUJQVlA4IDwAAACQAQCdASoMABAAA4BaJZwAAltEtAAA/u/W+0fgy9sh9kU4IubP2MV2TxO2S6iTlM4HVDgKPji6qgSeyAA=", "home2": "UklGRlgAAABXRUJQVlA4IEwAAADQAQCdASoMABAAA4BaJYwCdAEO4qVngAD+9wgGnMixpRWAaLiTroKZz1bqw6oPiPSfjc/cqvNAVxMgiZp3ytEHSHIC0+Dc9xV1O4AA", "dumbbell": "UklGRngAAABXRUJQVlA4IGwAAAAQAgCdASoMABAAA4BaJbACdAywCxcdatsAAP7tIwc9A+uMyfToWJQ3cisZKCuT0P33X6YecEHR4iPhCGlM5WJSf3pYfkOa73nv4+HgAt1/gGo+d7PNJ+lfhdezqmgoIoMj7r+UmI0aSQnuAAA=", "shoot": "UklGRmYAAABXRUJQVlA4IFoAAADQAQCdASoMABAAA4BaJQAB8QmeZEpjAAD+7Ct/yz1UVapIUXsRFyklApDWxOEp0JueHyoPXrBfg9Et/eC3tsdPM9eNFDHQ2IJLW6IqgFCxFNBhYeUIwRLAAAA=", "kbus": "UklGRlIAAABXRUJQVlA4IEYAAACwAQCdASoKAA4ABABoJZQAAuU/J6kAAP7ifZKj7aWhVMOm3uiQXqbmykiJiQ+Zxe6B3qUkOKjt2Ib5JbW4MqZ24zDUHAAA", "ktower": "UklGRkoAAABXRUJQVlA4ID4AAADwAQCdASoJAA4ABABoJZACdADdRH20bwAA/u3V/qUrt4HZFr2094VERjTx1+gV/S+ujvRmU4DMPLSgq+YQAA==", "kcamel": "UklGRkIAAABXRUJQVlA4IDYAAADQAQCdASoOAAkABABoJZwAAj00eXkgAAD+sgrGmDZ49wsZmDRwQi6iKW0pKxk/fnsjRXTgAAA=", "kgulab": "UklGRlIAAABXRUJQVlA4IEYAAACwAQCdASoJAA4ABABoJQBOgCLMH3rgAP5BBUBREPRVSLl3GYEqjeWCyQdvPnNtMqevMnPm2hlovs7amH8QnDWg/UBJAAAA", "kbazaar": "UklGRkoAAABXRUJQVlA4ID4AAAAQAgCdASoJAA4ABABoJQBOgB6Ii/JTdGwAAOJ9IYZjr3PeVxh1ZJm4/MNexZeW7rrYxhzBWos6jdG78AwAAA==", "kfrere": "UklGRlIAAABXRUJQVlA4IEYAAADwAQCdASoOAAgABABoJZACdADLuJOvBgAA/uGW/Yh5gfp337q/hzy90zsyOaYLk3tC/WpMVWS/LjJ8Uw4Unm9KbRcziowA", "kburger": "UklGRlAAAABXRUJQVlA4IEQAAACwAQCdASoJAA4ABABoJYwC7ADZZw8wAP6+iLzcDF5EM9Ms28cFba5VACsW94vVOaHixrXCUU3OMnrdJ6FqSiCzujoAAA==", "knight": "UklGRkYAAABXRUJQVlA4IDoAAAAQAgCdASoLAA4ABABoJZQAAujebWRNCHcgAP7mTlnkYxu/pXwkeBkaMPNBK+d1rm2p8kISuHn3z4AA", "kstreet": "UklGRlYAAABXRUJQVlA4IEoAAAAQAgCdASoOAAkABABoJYwC7AEWAkf3qaQAAP63CUHpceyNmL/QFcgJVQSmWP+YI9Iwrq3/1ZusSySDklgMIo/RqAwM1Ew7rAAAAA==", "kcycle": "UklGRlYAAABXRUJQVlA4IEoAAAAwAgCdASoKAA4ABABoJagCdAEQ/SmKnaE2+AD+8jPD1my3/p6ojKb5BNrpHT11wv9bkF0vSuUZh/sqk2VgBx7XNDRDOya22NoAAA==", "krick": "UklGRkAAAABXRUJQVlA4IDQAAADwAQCdASoJAA4ABABoJYwCdAEfhycM6QAA/snMT4R5J/TI1bdPDTs8udPxLRQEUh+r4QAA"};
// tiny preview + right-sized photo for the screen
const lq=k=>`background-image:url(data:image/webp;base64,${LQ[k]})`;
const pic=(k,alt='',sizes='(min-width:820px) 260px,150px',a=480,b=960)=>`<img class="ph" src="img/${k}-${a}.webp" srcset="img/${k}-${a}.webp ${a}w,img/${k}-${b}.webp ${b}w" sizes="${sizes}" alt="${alt}" loading="lazy" decoding="async">`;
const T=Object.fromEntries([...TILES,['tote','Bag'],['card','Card'],['cups','Cup'],['mphone','Phone'],['mpaper','Letterhead'],['minsta','Instagram']].map(t=>[t[0],t]));
const tile=(k,style='',cls='',post=0)=>{const [,type,line,dark]=T[k],l=post?line:type;return `<div data-k="${k}" class="tile photo ${dark?'dk':''} ${cls}" style="${lq(k)};${style}">${pic(k,l,cls==='big'?'(min-width:820px) 380px,240px':undefined)}<b>${l}</b></div>`};
const $=id=>document.getElementById(id);
const ask=(k,pos)=>`<span class="bubble ask" style="${pos}"><span>${ASK[k]}</span></span>`;

if($('fan')){
$('fan').innerHTML=[['builder',-110,-14,18],['lawn',-74,-9,6],['clinic',-38,-4,0],['chaiwala',0,0,-4],['home2',38,4,0],['school',74,9,6],['dumbbell',110,14,18]]
 .map(([k,x,r,t],i)=>tile(k,`--x:${x}px;--r:${r}deg;--t:${t}px;z-index:${4-Math.abs(i-3)}`)).join('')+ask('chaiwala','top:-14px');
$('casc').innerHTML=[['builder','left:0;top:30px'],['dumbbell','left:19%;top:56px'],['school','left:38%;top:84px'],['chaiwala','left:58%;top:62px']]
 .map(([k,st])=>tile(k,st)).join('')+ask('chaiwala','left:auto;right:0;top:12px');
}
if($('flash'))$('flash').innerHTML=['tote','card','cups','mphone','mpaper','minsta'].map(k=>`<div class="fc">${tile(k)}</div>`).join('');
$('yr').textContent=new Date().getFullYear();
// photo spots written in the page as data-ph
document.querySelectorAll('[data-ph]').forEach(e=>{const k=e.dataset.ph,big=!e.classList.contains('th');e.style.cssText=lq(k);e.innerHTML=k==='clothw'?pic(k,'','(min-width:820px) 1060px,170vw',900,1600):big?pic(k,'','300px'):`<img class="ph" src="img/${k}-240.webp" alt="" loading="lazy" decoding="async">`});
// the four big services show themselves
const layer=(k,i,alt='')=>`<div class="fade${i?'':' on'}" style="${lq(k)}">${pic(k,alt,'(min-width:820px) 540px,100vw')}</div>`;
if($('vLogo'))$('vLogo').innerHTML=[['tote','BrandBhai logo on a bag'],['card','BrandBhai logo on a card'],['cups','BrandBhai logo on cups']].map(([k,a],i)=>layer(k,i,a)).join('');
document.querySelectorAll('.feed').forEach(f=>{f.innerHTML=f.dataset.set.split('|').map(c=>{const h=c.split(',').map(k=>tile(k,'','',1)).join('');return `<div class="col">${h}<div aria-hidden="true">${h}</div></div>`}).join('')});
const CAPS=[['paratha','Hot parathas.'],['fruit','Fresh fruit.'],['shoes','New shoes.'],['pottery','Made by hand.']];
if($('vReel'))$('vReel').innerHTML=CAPS.map(([k],i)=>layer(k,i)).join('')+CAPS.map(([,c],i)=>`<p class="cap${i?'':' on'}">${c}</p>`).join('')+'<div class="prog"><i></i></div>';
// orders landing on the phone, one after another
const ORDERS=[['2 chicken biryani','Gulshan'],['6 seekh kebabs','Clifton'],['4 parathas, 2 chai','Nazimabad']];
if($('vShop'))$('vShop').innerHTML=layer('karahi',0,'Cook making karahi')+ORDERS.map(([p,a],i)=>`<div class="order${i?'':' on'}" style="top:${14+i*26}%"><b>New order: ${p}</b><span>${a}, cash on delivery</span></div>`).join('');

// before and after on the phone, post viewer, logo versions, launch posts
if($('ph3')){const f=$('ph3'),i=f.querySelector('input');i.oninput=()=>{f.dataset.used=1;f.style.setProperty('--x',i.value+'%')};
 const d=$('look');document.querySelector('.walls').addEventListener('click',e=>{const b=e.target.closest('[data-post]');if(!b)return;d.firstElementChild.src=b.firstElementChild.src;d.firstElementChild.alt=b.firstElementChild.alt;d.showModal()});d.addEventListener('click',e=>{if(e.target!==d.firstElementChild)d.close()});
 let on=0,p=0;const L=[...$('big4').querySelectorAll('span')],next=()=>{L.forEach(x=>x.classList.remove('was'));L[on].classList.replace('on','was');on=(on+1)%L.length;L[on].classList.add('on')},R=[...$('rev3').querySelectorAll('img')],turn=()=>{p++;R.forEach((x,k)=>x.dataset.p=(k-p%3+3)%3)};
 $('big4').onclick=next;$('rev3').onclick=turn;
 if(document.documentElement.classList.contains('anim')){let see=false;new IntersectionObserver(e=>see=e[e.length-1].isIntersecting).observe($('brand-studio'));setInterval(()=>{if(see&&!document.hidden)next()},3200);setInterval(()=>{if(see&&!document.hidden)turn()},2900);
  const io=new IntersectionObserver(e=>{if(!e[e.length-1].isIntersecting)return;io.disconnect();const t0=performance.now(),go=t=>{const q=Math.min(1,(t-t0)/3200);if(f.dataset.used)return;f.style.setProperty('--x',50+Math.sin(q*Math.PI*2)*38+'%');if(q<1)requestAnimationFrame(go)};requestAnimationFrame(go)},{threshold:.5});io.observe(f)}}
// package tabs: type of service, then the service
document.querySelectorAll('[data-cat],[data-svc]').forEach(b=>b.onclick=()=>{const cat=b.dataset.cat!==undefined,box=cat?b.closest('section'):b.closest('.cat'),i=cat?b.dataset.cat:b.dataset.svc;
 b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
 box.querySelectorAll(cat?'.cat':'.svcp').forEach(x=>{x.hidden=(cat?x.dataset.c:x.dataset.s)!==i;if(!x.hidden)x.querySelectorAll('.r').forEach(y=>y.classList.add('in'))})});
const nav=$('nav'),mb=$('menuBtn'),head=document.querySelector('header');
// glass header: clear at the top, blurred as soon as the page moves under it
const glass=()=>head.classList.toggle('stuck',scrollY>6);addEventListener('scroll',glass,{passive:true});glass();
const setMenu=o=>{nav.classList.toggle('open',o);head.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu'};
mb.onclick=()=>setMenu(!nav.classList.contains('open'));
nav.onclick=e=>{if(e.target.closest('a'))setMenu(false)};
addEventListener('click',e=>{if(nav.classList.contains('open')&&!e.target.closest('header'))setMenu(false)});
document.querySelectorAll('.wa').forEach(a=>{a.href=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(a.dataset.msg?`Hello BrandBhai! I am interested in ${a.dataset.msg}. Please send me a quote.`:HELLO)}`;a.target='_blank';a.rel='noopener'});

// ---- choose as you go: what people pick on any page is waiting for them in the quote form
const KEY='bb-quote',got=Object.assign({service:[],pack:'',addon:[]},(()=>{try{return JSON.parse(sessionStorage.getItem(KEY))}catch(_){return null}})());
const keep=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(got))}catch(_){}};
const val=id=>$(id)?$(id).value.trim().replace(/[ \t]+/g,' '):'';
const compose=()=>{const L=['Hello BrandBhai! I want a quote.'],row=(t,v)=>v&&L.push(t+': '+v);
 row('Name',val('fName'));row('Business',val('fBiz'));row('Phone',val('fPhone'));row('Email',val('fMail'));
 if(got.service.length||got.pack||got.addon.length)L.push('');
 row('Service',got.service.join(', '));row('Package',got.pack);row('Add-ons',got.addon.join(', '));
 const d=val('fInfo');if(d)L.push('','Project details: '+d);return L.join('\n')};
const fab=$('fab');
const refresh=()=>{keep();const n=got.service.length+got.addon.length+(got.pack?1:0);
 fab.classList.toggle('full',n>0);fab.innerHTML=n?`<span>${n} chosen</span><b>Get a Quote</b>`:'WhatsApp';
 if(n){fab.href='contact.html#contact';fab.removeAttribute('target')}else{fab.href=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(HELLO)}`;fab.target='_blank'}
 document.querySelectorAll('.pick[data-v],.mini[data-v]').forEach(b=>{const on=got[b.dataset.pick].includes(b.dataset.v);b.setAttribute('aria-pressed',on);if(b.dataset.pick==='service')b.firstElementChild.textContent=on?'Added to your quote':'Add to my quote'});
 if(!$('send'))return;
 const m=compose();$('slip').textContent=m;$('send').href=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(m)}`;
 const s=$('fService'),many=s.querySelector('.many'),all=got.service.join(', ');
 if(got.service.length>1){const o=many||s.appendChild(document.createElement('option'));o.className='many';o.value=o.textContent=all}else if(many)many.remove();
 s.value=all;const pk=$('fPack');if(got.pack&&![...pk.options].some(o=>o.value===got.pack))pk.add(new Option(got.pack,got.pack));pk.value=got.pack;
 $('extras').replaceChildren(...got.addon.map(v=>{const b=document.createElement('button');b.type='button';b.textContent=v+' \u00d7';b.setAttribute('aria-label','Remove '+v);b.onclick=()=>{got.addon=got.addon.filter(x=>x!==v);refresh()};return b}))};
document.querySelectorAll('button[data-pick]').forEach(b=>b.onclick=()=>{const k=b.dataset.pick,v=b.dataset.v;got[k]=got[k].includes(v)?got[k].filter(x=>x!==v):[...got[k],v];refresh()});
document.querySelectorAll('a[data-pack]').forEach(a=>a.addEventListener('click',()=>{got.pack=a.dataset.pack;keep()}));
if($('send')){['fName','fBiz','fPhone','fMail','fInfo'].forEach(i=>$(i).oninput=refresh);
 $('fService').onchange=e=>{if(!e.target.selectedOptions[0].classList.contains('many'))got.service=e.target.value?[e.target.value]:[];refresh()};$('fPack').onchange=e=>{got.pack=e.target.value;refresh()}}
refresh();addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
// before and after line
const ba=$('ba'),bar=ba&&ba.querySelector('input');if(ba)bar.oninput=()=>{ba.dataset.used=1;ba.style.setProperty('--x',bar.value+'%')};
// the button steps aside for the opening buttons and for the last step
const hide=new Set(),away=new IntersectionObserver(es=>{es.forEach(e=>hide[e.isIntersecting?'add':'delete'](e.target));fab.classList.toggle('rest',hide.size>0)});document.querySelectorAll('#showcase,#home .btns,#seo .btns,.big3,#contact,#start').forEach(e=>away.observe(e));

// the address follows the section on screen, without filling the back button
const goal=location.hash,born=performance.now();let spot=0;const secs=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;clearTimeout(spot);const id=e.target.id;
 if(goal&&performance.now()-born<1500)return;spot=setTimeout(()=>{const u=(id==='home'||id==='showcase')?location.pathname+location.search:'#'+id;try{if((location.hash||'')!==((id==='home'||id==='showcase')?'':u))history.replaceState(history.state,'',u)}catch(_){}},160)}),{rootMargin:'-45% 0px -54% 0px'});
document.querySelectorAll('section[id]').forEach(e=>secs.observe(e));

/* ---- changing words: every headline shows one phrase, then the next, in the next colour.
   Hover or tap: the letters jump one by one, each in its own colour ---- */
const calmly=matchMedia('(prefers-reduced-motion:reduce)').matches,JOY=['#FFD60A','#FF8A5B','#7CE0A3','#8FB8FF','#FF9CC4','#fff'];
const rots=[...document.querySelectorAll('.rot,.wd')].map((el,k)=>{const W=[...el.children];
 W.forEach(b=>{const t=b.textContent;b.innerHTML=`<span class="sr">${t}</span><span class="ls" aria-hidden="true">${[...t].map(c=>c===' '?' ':`<i>${c}</i>`).join('')}</span>`});
 const o={el,W,n:0,c:k%5,seen:false,at:0,busy:0};el.dataset.c=o.c;if(calmly)return o;
 o.next=()=>{if(W.length<2){el.dataset.c=o.c=(o.c+1)%5;return}W[o.n].classList.remove('on');o.n=(o.n+1)%W.length;W[o.n].classList.add('on');el.dataset.c=o.c=(o.c+1)%5};
 const joy=()=>{const now=performance.now();if(now<o.busy)return;const L=[...W[o.n].querySelectorAll('i')];o.busy=now+L.length*45+900;el.classList.add('joy');
  L.forEach((l,i)=>{l.style.color=JOY[(i+k)%JOY.length];l.animate([{transform:'none'},{transform:'translate3d(0,-.34em,0) rotate(-7deg)',offset:.35},{transform:'translate3d(0,.05em,0)',offset:.7},{transform:'none'}],{duration:460,delay:i*45,easing:'cubic-bezier(.3,.1,.3,1)'})});
  setTimeout(()=>{el.classList.remove('joy');L.forEach(l=>l.style.color='')},L.length*45+800)};
 el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')joy()});el.addEventListener('click',joy);return o});
if(!calmly&&'IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>{const o=rots.find(x=>x.el===e.target);o.seen=e.isIntersecting;o.at=performance.now()}));rots.forEach(o=>io.observe(o.el));
 const tick=setInterval(()=>{if(!rots.length||!rots[0].el.isConnected)return clearInterval(tick);if(document.hidden)return;const now=performance.now();rots.forEach(o=>{if(o.seen&&now>o.busy&&now-o.at>2700&&!o.el.matches(':hover')){o.at=now;o.next()}})},300)}
// a link to a section lands with its heading in view, also after fonts and photos have settled
const land=()=>{const t=goal.length>1&&document.getElementById(decodeURIComponent(goal.slice(1)));if(t&&performance.now()-born<4000&&!landed)t.scrollIntoView({behavior:'instant',block:'start'})};let landed=false;
['wheel','touchstart','keydown','pointerdown'].forEach(n=>addEventListener(n,()=>landed=true,{once:true,passive:true}));
if(goal){setTimeout(land,60);addEventListener('load',()=>{land();setTimeout(land,400)});if(document.fonts)document.fonts.ready.then(land)}

/* ================= motion ================= */
const root=document.documentElement,anim=root.classList.contains('anim');
// endless strips: content doubled, one transform moves it
document.querySelectorAll('.row,.strip').forEach(e=>{const h=e.innerHTML;e.innerHTML=h.repeat(e.classList.contains('wall')&&innerWidth<1500?2:innerWidth>1700?6:4);[...e.children].slice(e.children.length/2).forEach(x=>{x.setAttribute('aria-hidden','true');x.tabIndex=-1})});
if(anim&&$('belt')){const b=$('belt'),h=b.innerHTML,n=b.children.length;b.innerHTML=h.repeat(3);[...b.children].slice(n).forEach(e=>e.setAttribute('aria-hidden','true'))}
// photos: a tiny blurred preview shows at once, the real photo fades in when it lands
document.querySelectorAll('img.ph').forEach(i=>{
 if(i.complete&&i.naturalWidth)return;
 i.classList.add('wait');const ok=()=>i.classList.remove('wait');
 i.addEventListener('load',ok,{once:true});i.addEventListener('error',()=>i.remove(),{once:true});
});
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
 const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('run',e.isIntersecting)));
 document.querySelectorAll('.strip,.view,.view2,.shot,.look,.shotg').forEach(e=>io.observe(e));
}
if(anim)startMotion();
root.classList.add('ready');

function startMotion(){
 const all=q=>[...document.querySelectorAll(q)],mix=(a,b,t)=>a+(b-a)*t,cl=t=>Math.max(0,Math.min(1,t)),sm=t=>(t=cl(t),t*t*(3-2*t));
 // 1. headings come in word by word
 const split=el=>{let i=0;const walk=n=>{[...n.childNodes].forEach(c=>{
   if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t.trim()){if(t)f.append(' ');return}const s=document.createElement('span');s.className='w';s.style.setProperty('--i',i++);s.textContent=t;f.append(s)});c.replaceWith(f)}
   else if(c.nodeType===1&&(c.classList.contains('ic')||c.classList.contains('rot'))){c.classList.add('w');c.style.setProperty('--i',i++)}
   else if(c.nodeType===1&&c.tagName!=='BR')walk(c)})};walk(el)};
 const once=all('section h1:not(#line),section h2,section .sub');once.forEach(split);
 all('section .sub').forEach(e=>e.style.setProperty('--gap','22ms'));
 // 2. blocks slide up
 const block=(q,from)=>all(q).forEach((e,k)=>{e.classList.add('r');e.style.setProperty('--i',[...e.parentElement.children].indexOf(e)%6);if(from)e.style.setProperty('--from',typeof from==='function'?from(k):from);once.push(e)});
 block('.eyebrow');block('.stud:not(.look *)');block('.ideas:not(.under *)');block('.kind .duo','translate3d(0,60px,0) scale(.95)');block('.jump4 li','translate3d(0,40px,0) scale(.94)');block('.tease li','translate3d(0,40px,0) scale(.94)');block('.big3 li','translate3d(0,40px,0) scale(.94)');block('.four li','translate3d(0,40px,0)');block('.khi figure','translate3d(0,50px,0) rotate(-3deg)');block('.real a','translate3d(0,50px,0)');block('.gcmp figure','translate3d(0,50px,0)');block('.pickb');block('.tale>*','translate3d(0,40px,0)');block('.month>div');block('.month li');block('.twoup .look','translate3d(0,60px,0)');block('.note');block('.svcp>h3');block('.under3');block('.plain p');block('section .btns');block('.folder');block('.gap>div',k=>k?'translate3d(50px,0,0) rotate(3deg)':'translate3d(-50px,0,0) rotate(-3deg)');block('.ph3','translate3d(-60px,40px,0) rotate(-4deg)');block('.desk','translate3d(60px,40px,0) rotate(3deg)');block('.bento>*','scale(.86)');block('.tags:not(.hows .tags)');block('.blk','translate3d(0,60px,0)');block('.inds');block('.proj .tx');block('.frame','translate3d(0,70px,0) scale(.94)');block('.hows>li',k=>['translate3d(-60px,40px,0) rotate(-4deg)','translate3d(0,70px,0)','translate3d(60px,40px,0) rotate(4deg)'][k]);block('.cell','translate3d(0,50px,0)');block('.custom');block('.look','translate3d(0,60px,0) scale(.95)');block('.incl');block('.live');block('.svc','translate3d(0,70px,0) scale(.94)');block('.ba','scale(.9)');block('.steps li');block('.chat','translate3d(0,60px,0) rotate(2deg)');
 block('.work',k=>k%2?'translate3d(60px,40px,0) rotate(3deg)':'translate3d(-60px,40px,0) rotate(-3deg)');block('.mini','translate3d(0,30px,0) scale(.95)');block('.person',k=>k?'translate3d(80px,0,0)':'translate3d(-80px,0,0)');block('.faq');block('.slip','scale(.7)');
 block('.plan',k=>['translate3d(0,90px,0) rotate(-7deg)','translate3d(0,120px,0) scale(.88)','translate3d(0,90px,0) rotate(7deg)'][k%3]);
 all('.icons').forEach(b=>{b.classList.add('drop');once.push(b);[...b.children].forEach((c,i)=>{c.style.setProperty('--i',i);c.style.setProperty('--dx',((i*53)%90-45)+'px');c.style.setProperty('--dr',((i*97)%240-120)+'deg')})});
 all('.fan .bubble').forEach(b=>once.push(b));
 const seen=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting&&e.boundingClientRect.top>0)return;
   const t=e.target;t.classList.add('in');seen.unobserve(t);setTimeout(()=>t.classList.add('done'),2200)}),{rootMargin:'0px 0px -9% 0px'});
 // hero runs on its own clock
 const hero=$('home'),wait=(e,ms)=>e.style.setProperty('--wait',ms+'ms');
 all('.say').forEach(split);
 if($('fan')){hero.querySelectorAll('.sub,.btns,.tags').forEach((e,i)=>wait(e,1100+i*200));
 $('fan').querySelectorAll('.bubble').forEach((b,i)=>wait(b,2200+i*160))}

 // 3. scroll-linked movement. Runs off the main thread where the browser can (ScrollTimeline),
 // otherwise one small loop follows the scroll with a soft catch-up.
 let live=[],cur=scrollY,raf=0;const native='ScrollTimeline'in window;
 const max=()=>Math.max(1,root.scrollHeight-innerHeight);
 const scrub=(el,s0,s1,fn,n=1)=>{const m=max();s0=Math.max(0,Math.min(s0,m-2));s1=Math.max(s0+1,Math.min(s1,m));
  const k=[];for(let j=0;j<=n;j++)k.push({...fn(j/n),offset:mix(s0,s1,j/n)/m});
  if(k[0].offset>0)k.unshift({...fn(0),offset:0});if(k[k.length-1].offset<1)k.push({...fn(1),offset:1});
  let a;if(native)a=el.animate(k,{fill:'both',timeline:new ScrollTimeline({source:document.scrollingElement,axis:'block'})});
  else{a=el.animate(k,{fill:'both',duration:1000});a.pause()}live.push(a)};
 const paint=()=>{const m=max();live.forEach(a=>a.currentTime=1000*cl(cur/m))};
 const loop=()=>{const d=scrollY-cur;cur=Math.abs(d)<.4?scrollY:cur+d*.28;paint();raf=cur===scrollY?0:requestAnimationFrame(loop)};
 if(!native)addEventListener('scroll',()=>{raf=raf||requestAnimationFrame(loop)},{passive:true});
 const pos=e=>{let x=0,y=0,w=e.offsetWidth,h=e.offsetHeight;for(let n=e;n;n=n.offsetParent){x+=n.offsetLeft;y+=n.offsetTop}return{x:x+w/2,y:y+h/2,w,h}};

 // cards that travel from one section to the next
 const wrap=host=>[...host.querySelectorAll(':scope>.tile')].map(t=>{const d=document.createElement('div');d.className='trav';d.style.zIndex=t.style.zIndex||0;t.style.transform='';t.replaceWith(d);d.append(t);return d});
 const fan=$('fan')?wrap($('fan')):[];
 if(fan.length){fan.forEach((d,i)=>d.firstChild.classList.add(i===3?'first':'deal'));fan[3].classList.add('front');new IntersectionObserver(e=>$('fan')&&$('fan').classList.toggle('open',e[e.length-1].isIntersecting),{rootMargin:'0px 0px -30% 0px'}).observe($('casc'))}
 const FAN=[[-110,18,-14],[-74,6,-9],[-38,0,-4],[0,-4,0],[38,0,4],[74,6,9],[110,18,14]],goFan={0:0,6:1,5:2,3:3};

 const decks={};
 const journey=(host,cards,small,ratio,midY,home,spread,targets,to)=>{
  const wide=innerWidth>=820,H=pos(host),top=H.y-H.h/2,vw=root.clientWidth,t0=pos(targets[0]),W=t0.w,F=small/W;
  const cy=top+midY,ty=targets.reduce((a,t)=>a+pos(t).y,0)/targets.length,tx=targets.reduce((a,t)=>a+pos(t).x,0)/targets.length;
  const s0=Math.max(0,cy-innerHeight*(host.id==='fan'?.34:.42)),s1=Math.max(s0+260,ty-innerHeight*(wide?.6:.82));
  const side=wide?(host.id==='fan'?tx:vw-70):(host.id==='fan'?vw-22:vw+8);
  cards.forEach((d,i)=>{const h=W/ratio;d.style.width=W+'px';d.style.left=(H.w/2-W/2)+'px';d.style.top=(midY-h/2)+'px';
   const [hx,hy,hr]=home[i],x0=hx*spread,g=to(i),T=g===undefined?null:pos(targets[g]);
   const at=p=>{const a=sm(p/.4),b=T?sm((p-.55)/.45):0;
    const px=mix(mix(x0,side-H.x+(i-3)*3,a),T?T.x-H.x:0,b),py=mix(mix(hy,(i-3)*2,a),0,b)+mix(0,(T?T.y:ty)-cy,p);
    const r=mix(mix(hr,(i-3)*4,a),0,b),z=mix(mix(F,wide?F*.8:F*.46,a),1,b);
    return{transform:`translate3d(${px.toFixed(1)}px,${py.toFixed(1)}px,0) rotate(${r.toFixed(2)}deg) scale(${z.toFixed(4)})`,opacity:T?(wide?1:1-sm((p-.1)/.12)*(1-sm((p-.84)/.12))):1-sm((p-(wide?.25:.1))/(wide?.2:.12))}};
   // where this card sits when the pack is still closed
   d.firstChild.style.setProperty('--home',`rotate(${-hr}deg) translate3d(${-x0/F}px,${-hy/F}px,0) scale(.96)`);
   scrub(d,s0,s1,at,18)});
  decks[host.id]={cards,spread:[s0,s1],home:cards.map((d,i)=>[home[i][0]*spread,home[i][1],home[i][2],F]),land:cards.map((d,i)=>{const g=to(i);if(g===undefined)return null;const T=pos(targets[g]);return[T.x-H.x,T.y-cy,0,1]})};
  host.querySelectorAll('.bubble').forEach(b=>scrub(b,s0,mix(s0,s1,.18),p=>({opacity:1-p})));
  targets[0].parentElement.querySelectorAll('.bubble').forEach((b,i)=>scrub(b,mix(s0,s1,.86+i*.06),mix(s0,s1,1)+40+i*30,p=>{const e=sm(p),o=e+Math.sin(p*Math.PI)*.22;return{opacity:cl(p*5),transform:`scale(${o.toFixed(3)}) rotate(${(-14*(1-e)).toFixed(1)}deg)`}},8))};
 const build=()=>{live.forEach(a=>a.cancel());live=[];const wide=innerWidth>=820;if(!fan.length||!fan[0].isConnected)return;
  journey($('fan'),fan,wide?150:118,3/4,wide?134:112,FAN,wide?1.55:1,[...$('casc').querySelectorAll('.tile')],i=>goFan[i]);
  if(!native){cur=scrollY;paint()}};
 build();once.forEach(e=>seen.observe(e));
 let rt,w=innerWidth,h=root.scrollHeight;
 const again=()=>{clearTimeout(rt);rt=setTimeout(()=>{if(innerWidth===w&&Math.abs(root.scrollHeight-h)<4)return;w=innerWidth;h=root.scrollHeight;build()},180)};
 addEventListener('resize',again);if('ResizeObserver'in window)new ResizeObserver(again).observe(document.body);
 autoplay();

 // 4. nothing stays still: every photo group moves on by itself while it is on screen
 function autoplay(){
  const every=(el,ms,fn)=>{let on=false,busy=false;new IntersectionObserver(e=>on=e[e.length-1].isIntersecting,{threshold:.25}).observe(el);
   el.addEventListener('pointerdown',()=>{busy=true;setTimeout(()=>busy=false,5000)},{passive:true});
   setInterval(()=>{if(on&&!busy&&!document.hidden)fn()},ms)};
  // card decks: each card moves to the next place, the end card slips round the back
  // dir -1: everyone moves one place left, +1: right. A thrown card comes back in behind.
  let touched=0;
  const step=(dir=-1,thrown)=>{const D=decks.fan,[s0,s1]=D.spread,p=(scrollY-s0)/(s1-s0);
   if(!thrown&&(performance.now()-touched<4500||(p>.05&&p<.97)))return;
   const P=p<.5?D.home:D.land,M=D.cards.map(d=>new DOMMatrix(getComputedStyle(d).transform));
   const ix=D.cards.map((d,i)=>i).filter(i=>P[i]).sort((a,b)=>P[a][0]-P[b][0]||a-b),tiles=ix.map(i=>D.cards[i].firstChild),n=ix.length;
   tiles.forEach((t,k)=>{const to=(k+dir+n)%n,B=M[ix[to]];t.classList.remove('first','deal');D.cards[ix[to]].append(t);
    const rel=B.inverse().multiply(M[ix[k]]).toString(),far=Math.abs(to-k)>1;
    if(t===thrown)t.animate([{transform:'scale(.6)',opacity:0},{transform:'none',opacity:1}],{duration:520,delay:200,easing:'cubic-bezier(.2,1.2,.4,1)',fill:'backwards'});
    else if(!far)t.animate([{transform:rel},{transform:'none'}],{duration:thrown?520:850,easing:'cubic-bezier(.5,0,.15,1)'});
    else t.animate([{transform:rel,opacity:1},{transform:rel+' scale(.6)',opacity:0,offset:.4},{transform:'scale(.6)',opacity:0,offset:.55},{transform:'none',opacity:1}],{duration:850,easing:'ease-in-out'})});
   // the message always belongs to the card in front
   const k=D.cards[3].firstChild.dataset.k;all('.ask span').forEach(e=>{e.textContent=ASK[k];e.animate([{opacity:.2,transform:'translate3d(0,8px,0) scale(.85)'},{opacity:1,transform:'none'}],{duration:320,easing:'cubic-bezier(.3,1.5,.5,1)'})})};
  // pick a card up, follow the finger, then throw it or let it fall back
  const grab=(box,q,thrown)=>{let t=null,x0,y0,dx,dy,drag,inv,lx,lt,v,host;
   const put=()=>{const k=inv.transformPoint(new DOMPoint(dx,dy,0,0));return`translate3d(${k.x.toFixed(1)}px,${k.y.toFixed(1)}px,0) rotate(${(dx*.05).toFixed(1)}deg)`};
   box.addEventListener('pointerdown',e=>{const c=e.target.closest(q);if(!c||t||e.button)return;t=c;host=c.parentElement;x0=lx=e.clientX;y0=e.clientY;lt=e.timeStamp;v=dx=dy=0;drag=false;touched=performance.now()});
   addEventListener('pointermove',e=>{if(!t)return;dx=e.clientX-x0;dy=e.clientY-y0;
    if(!drag){if(Math.hypot(dx,dy)<7)return;drag=true;t.classList.remove('first','deal');t.getAnimations().forEach(a=>a.cancel());const m=getComputedStyle(host).transform;inv=(m==='none'?new DOMMatrix():new DOMMatrix(m)).inverse();t.classList.add('held');host.dataset.z=host.style.zIndex;if(q!=='.fc')host.style.zIndex=20}
    if(e.timeStamp>lt){v=.6*v+.4*(e.clientX-lx)/(e.timeStamp-lt);lx=e.clientX;lt=e.timeStamp}t.style.transform=put()});
   const drop=e=>{if(!t)return;const c=t,h=host;t=null;touched=performance.now();if(!drag)return;c.classList.remove('held');const from=c.style.transform;
    const back=()=>{if(q!=='.fc')h.style.zIndex=h.dataset.z};
    if(e.type==='pointerup'&&(Math.hypot(dx,dy)>80||Math.abs(v)>.45)){const l=Math.hypot(dx,dy)||1,s=Math.max(1,560/l);dx*=s;dy*=s;thrown(c,Math.sign(dx)||1,put(),from,back)}
    else{c.style.transform='';back();if(q!=='.fc')c.animate([{transform:from},{transform:'none'}],{duration:450,easing:'cubic-bezier(.3,1.6,.5,1)'});else flash.lay()}};
   addEventListener('pointerup',drop);addEventListener('pointercancel',drop)};
  if(fan.length)grab($('fan'),'.tile',(c,d,off,from,back)=>{const a=c.animate([{transform:from,opacity:1},{transform:off,opacity:0}],{duration:320,easing:'ease-out',fill:'forwards'});c.style.transform='';a.onfinish=()=>{back();step(d<0?-1:1,c);a.cancel()}});
  // logo flash cards: the front one leaves and slides in behind the rest, for ever
  if($('flash')){var flash={cards:[...$('flash').children],lay(){this.cards.forEach((c,i)=>{c.style.zIndex=20-i;c.style.opacity=i<4?1:0;c.style.transform=`translate3d(0,${-i*13}px,0) scale(${1-i*.055}) rotate(${i?(i%2?3:-3):0}deg)`})},
   go(d=1,off){if(this.busy)return;this.busy=true;const c=this.cards[0];c.style.transform=off||`translate3d(${d*108}%,-6%,0) rotate(${d*10}deg)`;setTimeout(()=>{this.cards.push(this.cards.shift());this.lay();this.busy=false},380)}};
  flash.lay();let fd=1;every($('flash'),2300,()=>{if(performance.now()-touched>3000)flash.go(fd=-fd)});
  grab($('flash'),'.fc',(c,d,off)=>{if(c===flash.cards[0]&&!flash.busy)flash.go(d,`translate3d(${d*108}%,-6%,0) rotate(${d*12}deg)`);else flash.lay()})}
  if(fan.length){setTimeout(()=>every($('fan'),3200,()=>step()),1600);
  every($('casc'),3200,()=>{if(scrollY>=decks.fan.spread[1]-4)step()})}
  // logo lands on one thing after another; the reel cuts from shot to shot
  const turnOn=(q,i)=>q.forEach((e,k)=>e.classList.toggle('on',k===i));
  if($('vLogo')){let lg=0;const lf=all('#vLogo .fade');every($('vLogo').parentElement,2800,()=>turnOn(lf,lg=(lg+1)%lf.length))}
  if($('vReel')){let rl=0;const rf=all('#vReel .fade'),rc=all('#vReel .cap'),pg=document.querySelector('.prog i');
  every($('vReel'),1900,()=>{rl=(rl+1)%rf.length;turnOn(rf,rl);turnOn(rc,rl);pg.animate([{transform:`scaleX(${rl/rf.length})`},{transform:`scaleX(${(rl+1)/rf.length})`}],{duration:1900,fill:'forwards'})})}
  // the chat plays by itself, then starts again
  if($('chat')){const ms=all('#chat .msg');let ci=2;const fresh=()=>ms.forEach((m,k)=>m.classList.toggle('on',k<2));fresh();
  every($('chat'),1900,()=>{if(ci<ms.length){const m=ms[ci];m.classList.add('on');const h=m.offsetHeight+9;
    ms.slice(Math.max(0,ci-7),ci).forEach(x=>x.animate([{transform:`translate3d(0,${h}px,0)`},{transform:'none'}],{duration:420,easing:'cubic-bezier(.2,.8,.2,1)'}));
    m.animate([{transform:'translate3d(0,24px,0) scale(.85)',opacity:0},{transform:'none',opacity:1}],{duration:480,easing:'cubic-bezier(.3,1.4,.5,1)'})}
   if(++ci>ms.length+3){ci=2;fresh()}})}
  // the before and after line shows once that it can move
  if(ba){const nb=new IntersectionObserver(e=>{if(!e[0].isIntersecting)return;nb.disconnect();const t0=performance.now();const go=t=>{const p=(t-t0)/2600;if(ba.dataset.used)return;ba.style.setProperty('--x',(50+Math.sin(Math.min(1,p)*Math.PI*2)*30*(1-Math.min(1,p)*.3))+'%');if(p<1)requestAnimationFrame(go);else ba.style.setProperty('--x','50%')};requestAnimationFrame(go)},{threshold:.55});nb.observe(ba)}
  // orders arrive one by one, then start again
  if($('vShop')){const od=all('.order');let oi=1;every($('vShop'),1500,()=>{if(oi>od.length+1){od.forEach(e=>e.classList.remove('on'));oi=0;return}if(od[oi])od[oi].classList.add('on');oi++})}
  // shop cards: an endless lane that drifts, and can be pushed either way
  if(!$('lane'))return;
  const lane=$('lane'),belt=$('belt'),nCard=belt.children.length/3;
  let W=0,bx=0,bv=-.03,on=false,hold=false,over=false,px=0,py=0,pt=0,last=0,run=0;const size=()=>W=belt.children[nCard].offsetLeft-belt.children[0].offsetLeft;size();addEventListener('resize',size);
  const drift=t=>{const dt=Math.min(40,t-last||16);last=t;if(!hold){const rest=over?0:-.03;bv+=(rest-bv)*Math.min(1,dt/420);bx+=bv*dt}bx=((bx%W)-W)%W;belt.style.transform=`translate3d(${bx.toFixed(2)}px,0,0)`;run=on?requestAnimationFrame(drift):0};
  new IntersectionObserver(e=>{on=e[e.length-1].isIntersecting;if(on&&!run)run=requestAnimationFrame(drift)}).observe(lane);
  lane.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')over=true});lane.addEventListener('pointerleave',()=>over=false);
  lane.addEventListener('pointerdown',e=>{if(e.button)return;hold=true;bv=0;px=e.clientX;pt=e.timeStamp;lane.classList.add('held')});
  addEventListener('pointermove',e=>{if(!hold)return;const d=e.clientX-px,dt=e.timeStamp-pt;bx+=d;if(dt>0)bv=.6*bv+.4*d/dt;px=e.clientX;pt=e.timeStamp});
  const let_go=()=>{hold=false;lane.classList.remove('held')};addEventListener('pointerup',let_go);addEventListener('pointercancel',let_go);
  lane.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();bx-=e.deltaX}},{passive:false});
  lane.addEventListener('keydown',e=>{const k={ArrowLeft:1,ArrowRight:-1}[e.key];if(k){e.preventDefault();bv=k*1.1}});
 }
 // weak phone check: time real frames during the opening
 let f=[],p0=0;const probe=t=>{if(p0)f.push(t-p0);p0=t;if(f.length<45)requestAnimationFrame(probe);else if(f.sort((a,b)=>a-b)[30]>26)root.classList.add('lite')};
 setTimeout(()=>requestAnimationFrame(probe),300);
}
}
