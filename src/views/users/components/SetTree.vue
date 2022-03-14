<template>
  <el-dialog :title="title" :visible.sync="dialogFormVisible" @close="close">
    <div class="card-container">
      <el-card shadow="hover" class="card">
        <vab-query-form>
          <el-button icon="el-icon-plus" type="primary" @click="showHandleBind">
            绑定地产
          </el-button>
        </vab-query-form>
        <el-table
          v-loading="bindBuildingLoading"
          :data="bindBuildingList"
          :element-loading-text="elementLoadingText"
          :height="bindBuildingHeight"
        >
          <el-table-column
            show-overflow-tooltip
            prop="floorName"
            label="楼盘名称"
            width="100px"
          ></el-table-column>
          <el-table-column
            show-overflow-tooltip
            label="装修情况"
            prop="base.renovationCondition"
            width="100px"
          ></el-table-column>
          <el-table-column
            show-overflow-tooltip
            label="建筑类别"
            prop="base.buildingCategory"
            width="100px"
          ></el-table-column>
          <el-table-column width="100px" show-overflow-tooltip label="操作">
            <template #default="{ row }">
              <el-button type="text" @click="handleUnbind(row)">解绑</el-button>
            </template>
          </el-table-column>
        </el-table>
        <el-pagination
          :background="background"
          :current-page="bindBuildingQueryForm.pageNum"
          :layout="layout"
          :page-size="bindBuildingQueryForm.pageSize"
          :total="bindBuildingTotal"
          @current-change="BuildingHandleCurrentChange"
          @size-change="BuildingHandleSizeChange"
        ></el-pagination>
      </el-card>
      <el-card shadow="hover" class="card"></el-card>
    </div>
    <!-- 地产对话框 -->
    <el-dialog
      title="选择绑定的地产"
      :visible.sync="buildingDialogFormVisible"
      append-to-body
      @close="buildingClose"
    >
      <vab-query-form>
        <el-form
          ref="form"
          :model="buildingQueryForm"
          :inline="true"
          @submit.native.prevent
        >
          <el-form-item>
            <el-input
              v-model.trim="buildingQueryForm.queryBean.floorName"
              placeholder="楼盘名称"
            />
          </el-form-item>
          <el-form-item>
            <el-button
              icon="el-icon-search"
              type="primary"
              native-type="submit"
              @click="handleQuery"
            >
              查询
            </el-button>
          </el-form-item>
        </el-form>
      </vab-query-form>
      <el-table
        v-loading="buildingListLoading"
        :data="buildingList"
        :element-loading-text="elementLoadingText"
        :height="buildingHeight"
      >
        <el-table-column
          show-overflow-tooltip
          prop="floorName"
          label="楼盘名称"
          width="100px"
        ></el-table-column>
        <el-table-column
          show-overflow-tooltip
          label="开盘时间"
          prop="base.openingQuotation"
          width="100px"
        ></el-table-column>
        <el-table-column
          show-overflow-tooltip
          label="装修情况"
          prop="base.renovationCondition"
          width="100px"
        ></el-table-column>
        <el-table-column
          show-overflow-tooltip
          label="建筑类别"
          prop="base.buildingCategory"
          width="100px"
        ></el-table-column>
        <el-table-column
          show-overflow-tooltip
          label="销售状态"
          prop="estateStatus"
        ></el-table-column>
        <el-table-column show-overflow-tooltip label="操作" width="180px">
          <template #default="{ row }">
            <el-button type="text" @click="handleBind(row)">绑定</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination
        :background="background"
        :current-page="buildingQueryForm.pageNum"
        :layout="layout"
        :page-size="buildingQueryForm.pageSize"
        :total="buildingTotal"
        @current-change="bindBuildingHandleCurrentChange"
        @size-change="BuildingHandleSizeChange"
      ></el-pagination>
    </el-dialog>
    <!-- 房源对话框 -->
    <el-dialog
      title="选择绑定的房源"
      :visible.sync="bindHouseDialogFormVisible"
      @close="houseClose"
    >
      <vab-query-form>
        <el-form
          ref="form"
          :model="queryForm.queryBean"
          :inline="true"
          @submit.native.prevent
        >
          <el-form-item>
            <el-input
              v-model.trim="queryForm.queryBean.estateType"
              placeholder="房源类型"
            />
          </el-form-item>
          <el-form-item>
            <el-input
              v-model.trim="queryForm.queryBean.building"
              placeholder="楼栋号"
            />
          </el-form-item>
          <el-form-item>
            <el-input
              v-model.trim="queryForm.queryBean.estateName"
              placeholder="房源名称"
            />
          </el-form-item>
          <el-form-item>
            <el-button
              icon="el-icon-search"
              type="primary"
              native-type="submit"
              @click="handleQuery"
            >
              查询
            </el-button>
          </el-form-item>
        </el-form>
      </vab-query-form>
      <el-table
        v-loading="listLoading"
        :data="list"
        :element-loading-text="elementLoadingText"
        :height="height"
      >
        <el-table-column
          show-overflow-tooltip
          prop="projectName"
          label="项目名称"
          width="100"
        ></el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="estateName"
          label="名称"
          width="100"
        ></el-table-column>

        <el-table-column
          show-overflow-tooltip
          label="房屋类型"
          prop="estateType"
          width="120"
        ></el-table-column>

        <el-table-column
          show-overflow-tooltip
          label="楼栋"
          prop="building"
          width="80"
        ></el-table-column>

        <el-table-column
          show-overflow-tooltip
          label="单元"
          prop="unit"
          width="80"
        ></el-table-column>
        <el-table-column
          show-overflow-tooltip
          label="房间号"
          prop="num"
          width="80"
        ></el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="address"
          label="地址"
        ></el-table-column>
      </el-table>
      <el-pagination
        :background="background"
        :current-page="queryForm.pageNum"
        :layout="layout"
        :page-size="queryForm.pageSize"
        :total="total"
        @current-change="handleCurrentChange"
        @size-change="handleSizeChange"
      ></el-pagination>
    </el-dialog>
  </el-dialog>
</template>

<script>
  import { fetchBuildingList } from '@/api/building'
  import { fetchHouseList } from '@/api/house'
  export default {
    name: 'SetTree',
    components: {},
    data() {
      return {
        //
        //已绑定的地产列表
        bindBuildingLoading: false,
        bindBuildingList: [],
        bindBuildingQueryForm: {
          pageNum: 1,
          pageSize: 10,
          queryBean: {},
        },
        bindBuildingTotal: 0,

        //地产对话框
        buildingList: [],
        buildingListLoading: false,
        layout: 'total, sizes, prev, pager, next, jumper',
        buildingTotal: 0,
        background: true,
        elementLoadingText: '正在加载...',
        buildingQueryForm: {
          pageNum: 1,
          pageSize: 20,
          queryBean: {},
        },
        //房源对话框
        list: [],
        listLoading: true,
        total: 0,
        queryForm: {
          pageNum: 1,
          pageSize: 10,
          queryBean: {},
        },
        title: '',
        dialogFormVisible: false,
        buildingDialogFormVisible: false,
        bindHouseDialogFormVisible: false,
      }
    },
    computed: {
      buildingHeight() {
        return this.$baseTableHeight()
      },
      bindBuildingHeight() {
        return this.$baseTableHeight()
      },
      height() {
        return this.$baseTableHeight()
      },
    },
    created() {
      this.fetchData()
      this.bindBuildingFetchData()
      this.fetchHouseData()
    },
    methods: {
      showEdit(row) {
        if (!row) {
          console.log('未选择对应row')
        } else {
          this.title = '配置地产或房源'
          console.log(row)
          this.form = Object.assign({}, row)
        }
        this.dialogFormVisible = true
      },
      showHandleBind() {
        this.buildingDialogFormVisible = true
      },
      showHouseBind() {
        this.bindHouseDialogFormVisible = true
      },
      close() {
        this.dialogFormVisible = false
      },
      buildingClose() {
        this.buildingDialogFormVisible = false
      },
      houseClose() {
        this.bindHouseDialogFormVisible = false
      },
      handleBind() {},
      handleUnbind(row) {},
      BuildingHandleSizeChange(val) {
        this.buildingQueryForm.pageSize = val
        this.fetchData()
      },
      bindBuildingHandleSizeChange(val) {
        this.bindBuildingQueryForm.pageSize = val
        this.bindBuildingFetchData()
      },
      BuildingHandleCurrentChange(val) {
        this.buildingQueryForm.pageNum = val
        this.fetchData()
      },
      bindBuildingHandleCurrentChange(val) {
        this.bindBuildingQueryForm.pageNum = val
        this.bindBuildingFetchData()
      },
      handleQuery() {
        this.fetchData()
      },
      // 获取单页地产列表
      async fetchData() {
        this.buildingListLoading = true
        const { data } = await fetchBuildingList(this.buildingQueryForm)
        const { body, message } = data
        if (message == '成功') {
          const { data, totalSize } = body
          this.buildingTotal = totalSize
          this.buildingList = data
          this.$baseNotify('数据获取完毕！', '成功', 'success', 'top-right')
          console.log(data)
        }
        this.buildingListLoading = false
      },
      // 获取已绑定地产列表
      async bindBuildingFetchData() {
        this.bindBuildingLoading = true
        const { data } = await fetchBuildingList(this.bindBuildingQueryForm)
        const { body, message } = data
        if (message == '成功') {
          const { data, totalSize } = body
          this.bindBuildingTotal = totalSize
          this.bindBuildingList = data
          this.$baseNotify('数据获取完毕！', '成功', 'success', 'top-right')
        }
        this.bindBuildingLoading = false
      },
    },
  }
</script>
<style lang="scss" scoped>
  .card-container {
    display: flex;
    flex-direction: row;
    .card {
      width: 100%;
      margin-left: 10px;
    }
  }
</style>
