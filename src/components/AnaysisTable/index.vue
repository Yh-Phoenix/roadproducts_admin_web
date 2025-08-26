<template>
    <div class="b_table">
        <div class="t_item header">
            <div class="item" v-for="(item, index) in tableHeader" :key="index">{{ item }}</div>
        </div>
        <div class="t_item" v-for="(item, index) in tableData" :key="index">
            <div class="item" v-if="!isRoad">
                <div :class="['number_s', ['one', 'two', 'three'][index]]">
                    {{ index + 1 }}
                </div>
            </div>
            <div class="item" v-else>{{ item.dept || '' }}</div>


            <div :class="['item',isRoad?'item1':'']"  @click="enterCompanyList(item.name)" :title="item.name">{{ item.name }}</div>
            <div v-if="isPbc" class="item">{{ item.number }}</div>
            <div class="item">{{ item.value | formatNum}}</div>
            <div class="item lookUp" v-if="tableHeader.includes('详情') && !isClear" @click="lookUpDetail(item)">查看</div>
                  <div class="item lookUp" v-if="tableHeader.includes('详情') && isClear" @click="lookUpClearDetail(item)">查看</div>
        </div>


        <el-dialog
            title="中队巡查率"
            :visible.sync="dialogVisible"
            v-if="dialogVisible"
            width="50%">
            <DeptList  :ListData="xcData" :Header="tableHeader"  :selectParam="timeParam"></DeptList>
        </el-dialog>

        <el-dialog
            :title="clearTitle"
            :visible.sync="dialogClear"
            v-if="dialogClear"
            :modal="false"
            width="50%">
            <ClearList  :ListData="clearData" ></ClearList>
        </el-dialog>


    </div>
</template>
<script>
import DeptList from './dialog/deptList.vue'
import ClearList from './dialog/clearList.vue'
export default {
    props: {
        tableHeader: {
            // 表头,例如 ['排名','公司','补录次数']zzzzzzz
            type: Array,
            default: () => {
                return []
            }
        },
        tableData: {
            // 表格数据,例如  tableData: [ { name: '忻州公司', value: 10 }]
            type: Array,
            default: () => {
                return []
            }
        },
        isRoad:{
            type:Boolean,
            default:false
        },
        isPbc:{
            type:Boolean,
            default:false
        },
        isClear:{
            type:Boolean,
            default:false
        },
        timeParam:{
            type:Object,
            default: () => {
                return {}
            }
        },
    },
    data(){
        return{
            dialogVisible:false,
            dialogClear:false,
            xcData:{},
            clearData:{},
            clearTitle:''
        }
    }, 
    methods:{
        lookUpClearDetail(e){
            switch (e.type) {
                case 'average':
                    this.clearTitle = '平均作业时间'
                    break;
                case 'start':
                    this.clearTitle = '10分钟出发率'
                    break;
                case 'arrive':
                    this.clearTitle = '40分钟到达率'
                    break;
                default:
                    break;
            }
            
            this.clearData = e
            this.dialogClear = true
        },
        enterCompanyList(name){
            this.$emit('enterList',name)
        },
        lookUpDetail(e){
            this.xcData = e
            this.dialogVisible = true
        },
    },
    components:{
        DeptList,
        ClearList
    }
}
</script>
<style lang="scss" scoped>
.b_table {
    overflow-y: auto;
    background: #ffffff;
    padding: 0 12px;
    font-size: 14px;
    box-sizing: border-box;
    color: #1D2129;

    .t_item {
        height: 40px;
        display: flex;
        .lookUp{
            color: rgba(70,166,255);
            cursor: pointer;
        }
        .item {
            flex: 1;
            border-bottom: 1px solid #eaeaea;
            display: flex;
            justify-content: center;
            align-items: center;
        }
        .item1{
            white-space: nowrap;      /* 防止文本换行 */
            overflow: hidden;         /* 超出部分隐藏 */
            text-overflow: ellipsis;  /* 超出部分显示省略号 */
            justify-content: flex-start;
        }
        .number_s {
            width: 22px;
            height: 22px;
            border-radius: 50%;
            color:#222222;
            display: flex;
            justify-content: center;
            align-items: center;
        }

        .one {
            background: #ff0202;
            color: #fff;
        }

        .two {
            background: #ff7302;
            color: #fff;
        }


        .three {
            background: #ffaf02;
            color: #fff;
        }
    }

    .header {
        background: #F2F3F5;
        font-weight: 700;
        .item {
            border: none;
        }
    }
}
</style>